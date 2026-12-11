"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useAnimationControls } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PageTransitionContextValue {
  navigate: (href: string) => void;
  prefetch: (href: string) => void;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  navigate: () => {},
  prefetch: () => {},
});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

const PILLAR_COUNT = 4;
const DURATION = 0.5;
const STAGGER = 0.05;
const EASE: [number, number, number, number] = [0.35, 0, 0.15, 1];

function nextAnimationFrame(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => resolve());
  });
}

function waitForImageReady(img: HTMLImageElement, timeoutMs = 8000): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      img.removeEventListener("load", onLoad);
      img.removeEventListener("error", onError);
      resolve();
    };

    const decodeAndFinish = () => {
      if (typeof img.decode === "function" && img.naturalWidth > 0) {
        img.decode().catch(() => undefined).finally(finish);
      } else {
        finish();
      }
    };

    const onLoad = () => decodeAndFinish();
    const onError = () => finish();

    const timer = setTimeout(finish, timeoutMs);

    if (img.complete) {
      decodeAndFinish();
      return;
    }

    img.addEventListener("load", onLoad, { once: true });
    img.addEventListener("error", onError, { once: true });
  });
}

async function waitForPageLoaded(isCurrent: () => boolean): Promise<void> {
  // Allow React to commit the new route DOM and Lenis/ScrollTrigger to reset scroll
  await nextAnimationFrame();
  if (!isCurrent()) return;
  await nextAnimationFrame();
  if (!isCurrent()) return;

  if (typeof document !== "undefined" && document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready.catch(() => undefined),
      new Promise<void>((resolve) => setTimeout(resolve, 3000)),
    ]);
  }
  if (!isCurrent()) return;

  const mainEl = document.getElementById("main-content");
  if (mainEl) {
    const viewportLimit = window.innerHeight * 1.4;
    const allImages = Array.from(mainEl.querySelectorAll<HTMLImageElement>("img"));

    const criticalImages = allImages.filter((img) => {
      if (img.loading !== "lazy") return true;
      const rect = img.getBoundingClientRect();
      return (rect.width > 0 || rect.height > 0) && rect.top < viewportLimit;
    });

    if (criticalImages.length > 0) {
      await Promise.all(criticalImages.map((img) => waitForImageReady(img, 8000)));
    }
  }
  if (!isCurrent()) return;

  await nextAnimationFrame();
}

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const p0 = useAnimationControls();
  const p1 = useAnimationControls();
  const p2 = useAnimationControls();
  const p3 = useAnimationControls();
  const pillarControls = useMemo(() => [p0, p1, p2, p3], [p0, p1, p2, p3]);

  const [isCovering, setIsCovering] = useState(false);
  const isTransitioningRef = useRef(false);
  const navTokenRef = useRef(0);
  const prevPathnameRef = useRef(pathname);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const slideOutPillars = useCallback(
    async (token: number) => {
      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
      await waitForPageLoaded(() => navTokenRef.current === token);
      if (navTokenRef.current !== token) return;

      ScrollTrigger.refresh();

      // Same 4 pillars continue upward off the top in the same staggered pattern
      await Promise.all(
        pillarControls.map((ctrl, i) =>
          ctrl.start({
            y: "-100%",
            transition: { duration: DURATION, ease: EASE, delay: i * STAGGER },
          })
        )
      );
      if (navTokenRef.current !== token) return;

      pillarControls.forEach((ctrl) => ctrl.set({ y: "100%" }));
      isTransitioningRef.current = false;
      setIsCovering(false);
      ScrollTrigger.refresh();
    },
    [pillarControls]
  );

  // After the next route mounts, wait until loaded, then slide all 4 pillars upward off screen
  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (!isTransitioningRef.current) {
      ScrollTrigger.refresh();
      return;
    }

    const token = navTokenRef.current;
    void slideOutPillars(token);
  }, [pathname, slideOutPillars]);

  const prefetch = useCallback(
    (href: string) => {
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        return;
      }
      router.prefetch(href);
    },
    [router]
  );

  const navigate = useCallback(
    async (href: string) => {
      let targetUrl: URL;
      try {
        targetUrl = new URL(href, window.location.origin);
      } catch {
        return;
      }

      const currentUrl = new URL(window.location.href);
      if (
        targetUrl.pathname === currentUrl.pathname &&
        targetUrl.search === currentUrl.search
      ) {
        if (targetUrl.hash) {
          const el = document.querySelector(targetUrl.hash);
          if (el instanceof HTMLElement) {
            el.scrollIntoView({ behavior: "smooth" });
          }
        }
        return;
      }

      if (isTransitioningRef.current) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) {
        router.push(href);
        return;
      }

      const token = ++navTokenRef.current;
      isTransitioningRef.current = true;
      setIsCovering(true);

      // Begin loading the destination route immediately as the pillars rise
      router.prefetch(href);

      // Ensure pillars start from bottom before rising
      pillarControls.forEach((ctrl) => ctrl.set({ y: "100%" }));

      // Slide the 4 pillars straight up from bottom to cover the screen
      await Promise.all(
        pillarControls.map((ctrl, i) =>
          ctrl.start({
            y: "0%",
            transition: { duration: DURATION, ease: EASE, delay: i * STAGGER },
          })
        )
      );

      if (navTokenRef.current !== token) return;

      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      router.push(href);

      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
      }
      safetyTimerRef.current = setTimeout(() => {
        if (navTokenRef.current !== token || !isTransitioningRef.current) {
          return;
        }
        void slideOutPillars(token);
      }, 12000);
    },
    [pillarControls, router, slideOutPillars]
  );

  const contextValue = useMemo(
    () => ({ navigate, prefetch }),
    [navigate, prefetch]
  );

  return (
    <PageTransitionContext.Provider value={contextValue}>
      {children}

      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[9990] grid grid-cols-4 overflow-hidden ${
          isCovering ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {Array.from({ length: PILLAR_COUNT }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100%" }}
            animate={pillarControls[i]}
            className={`h-full w-full will-change-transform border-y border-walnut/20 bg-limestone ${
              i < PILLAR_COUNT - 1 ? "border-r border-walnut/15" : ""
            }`}
          />
        ))}
      </div>
    </PageTransitionContext.Provider>
  );
}
