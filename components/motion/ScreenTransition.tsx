"use client";

import { memo, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScreenTransitionProps {
  children: React.ReactNode;
}

type TransitionPhase =
  | "idle"
  | "covering"
  | "waiting-route"
  | "waiting-assets"
  | "revealing";

const PILLAR_COUNT = 4;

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
  // Wait for React to commit the new route DOM and Lenis/ScrollTrigger to reset scroll
  await nextAnimationFrame();
  if (!isCurrent()) return;
  await nextAnimationFrame();
  if (!isCurrent()) return;

  // Ensure web fonts for headings/body are ready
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

interface PillarOverlayProps {
  overlayRef: React.RefObject<HTMLDivElement | null>;
  pillarRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

// Memoized so route re-renders never touch GSAP-controlled inline styles
const PillarOverlay = memo(function PillarOverlay({
  overlayRef,
  pillarRefs,
}: PillarOverlayProps) {
  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none invisible fixed inset-0 z-[70] grid grid-cols-4 overflow-hidden"
    >
      {Array.from({ length: PILLAR_COUNT }).map((_, index) => (
        <div
          key={index}
          ref={(el) => {
            pillarRefs.current[index] = el;
          }}
          className={`h-full w-full translate-y-full will-change-transform border-y border-walnut/20 bg-limestone ${
            index < PILLAR_COUNT - 1 ? "border-r border-walnut/15" : ""
          }`}
        />
      ))}
    </div>
  );
});

export function ScreenTransition({ children }: ScreenTransitionProps) {
  const router = useRouter();
  const pathname = usePathname();

  const routerRef = useRef(router);
  useEffect(() => {
    routerRef.current = router;
  }, [router]);

  const overlayRef = useRef<HTMLDivElement>(null);
  const pillarRefs = useRef<(HTMLDivElement | null)[]>([]);

  const prevPathnameRef = useRef(pathname);
  const phaseRef = useRef<TransitionPhase>("idle");
  const navTokenRef = useRef(0);
  const coverDoneRef = useRef(false);
  const routeArrivedRef = useRef(false);
  const navSafetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const resetOverlayHidden = () => {
    const overlay = overlayRef.current;
    const pillars = pillarRefs.current.filter(Boolean);
    if (overlay) {
      gsap.set(overlay, { clearProps: "visibility,pointerEvents" });
    }
    if (pillars.length) {
      gsap.set(pillars, { clearProps: "transform" });
    }
  };

  const runExitReveal = (token: number) => {
    if (navTokenRef.current !== token) return;

    const overlay = overlayRef.current;
    const pillars = pillarRefs.current.filter(Boolean);

    if (!overlay || pillars.length === 0) {
      phaseRef.current = "idle";
      coverDoneRef.current = false;
      routeArrivedRef.current = false;
      resetOverlayHidden();
      return;
    }

    phaseRef.current = "revealing";
    activeTimelineRef.current?.kill();

    ScrollTrigger.refresh();

    const tl = gsap.timeline({
      onComplete: () => {
        if (navTokenRef.current !== token) return;
        phaseRef.current = "idle";
        coverDoneRef.current = false;
        routeArrivedRef.current = false;
        resetOverlayHidden();
        ScrollTrigger.refresh();
      },
    });
    activeTimelineRef.current = tl;

    // The 4 pillars that covered the screen continue going up in the same staggered pattern
    tl.to(pillars, {
      yPercent: -100,
      duration: 0.56,
      stagger: 0.045,
      ease: "power3.inOut",
    });
  };

  const beginAssetWaitAndReveal = (token: number) => {
    if (navTokenRef.current !== token) return;
    if (!coverDoneRef.current || !routeArrivedRef.current) return;

    phaseRef.current = "waiting-assets";

    void waitForPageLoaded(() => navTokenRef.current === token).then(() => {
      if (navTokenRef.current !== token) return;
      runExitReveal(token);
    });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const onWindowClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target instanceof Element ? e.target : null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        anchor.getAttribute("rel")?.includes("external")
      ) {
        return;
      }

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      const currentUrl = new URL(window.location.href);
      if (
        url.pathname === currentUrl.pathname &&
        url.search === currentUrl.search
      ) {
        return;
      }

      e.preventDefault();

      if (phaseRef.current !== "idle") {
        return;
      }

      const nextDestination = `${url.pathname}${url.search}${url.hash}`;
      const token = ++navTokenRef.current;

      phaseRef.current = "covering";
      coverDoneRef.current = false;
      routeArrivedRef.current = false;

      // Start prefetching immediately while the 4 pillars rise
      routerRef.current.prefetch(nextDestination);

      const overlay = overlayRef.current;
      const pillars = pillarRefs.current.filter(Boolean);

      if (!overlay || pillars.length === 0) {
        routerRef.current.push(nextDestination);
        return;
      }

      activeTimelineRef.current?.kill();

      gsap.set(overlay, { visibility: "visible", pointerEvents: "auto" });
      gsap.set(pillars, { yPercent: 100 });

      const coverTl = gsap.timeline({
        onComplete: () => {
          if (navTokenRef.current !== token) return;
          coverDoneRef.current = true;

          if (routeArrivedRef.current) {
            beginAssetWaitAndReveal(token);
            return;
          }

          phaseRef.current = "waiting-route";
          routerRef.current.push(nextDestination);

          // Emergency circuit-breaker only if router.push never resolves (e.g. offline failure)
          if (navSafetyTimerRef.current) {
            clearTimeout(navSafetyTimerRef.current);
          }
          navSafetyTimerRef.current = setTimeout(() => {
            if (
              navTokenRef.current !== token ||
              phaseRef.current !== "waiting-route"
            ) {
              return;
            }
            routeArrivedRef.current = true;
            beginAssetWaitAndReveal(token);
          }, 12000);
        },
      });
      activeTimelineRef.current = coverTl;

      // Start straight from the 4 pillars going up immediately on click
      coverTl.to(pillars, {
        yPercent: 0,
        duration: 0.48,
        stagger: 0.045,
        ease: "power3.out",
      });
    };

    // Capture on window so e.preventDefault() runs before React 19's document delegation
    window.addEventListener("click", onWindowClick, { capture: true });
    return () => {
      window.removeEventListener("click", onWindowClick, { capture: true });
      if (navSafetyTimerRef.current) {
        clearTimeout(navSafetyTimerRef.current);
      }
      activeTimelineRef.current?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (navSafetyTimerRef.current) {
      clearTimeout(navSafetyTimerRef.current);
      navSafetyTimerRef.current = null;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      phaseRef.current = "idle";
      coverDoneRef.current = false;
      routeArrivedRef.current = false;
      ScrollTrigger.refresh();
      return;
    }

    // Handle browser back/forward (popstate) when pillars aren't already covering
    if (phaseRef.current === "idle") {
      const token = ++navTokenRef.current;
      coverDoneRef.current = true;
      routeArrivedRef.current = true;

      const overlay = overlayRef.current;
      const pillars = pillarRefs.current.filter(Boolean);
      if (overlay && pillars.length > 0) {
        gsap.set(overlay, { visibility: "visible", pointerEvents: "auto" });
        gsap.set(pillars, { yPercent: 0 });
      }

      beginAssetWaitAndReveal(token);
      return;
    }

    routeArrivedRef.current = true;
    const token = navTokenRef.current;

    if (coverDoneRef.current) {
      beginAssetWaitAndReveal(token);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <>
      <PillarOverlay overlayRef={overlayRef} pillarRefs={pillarRefs} />
      <div className="flex-1 flex flex-col">{children}</div>
    </>
  );
}
