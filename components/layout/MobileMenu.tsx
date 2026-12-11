"use client";

import { useEffect, useRef } from "react";
import TransitionLink from "@/components/motion/TransitionLink";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/content/site";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto overscroll-contain bg-background text-foreground px-5 sm:px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:hidden"
          data-lenis-prevent
        >
          <div className="flex h-16 shrink-0 items-center justify-between">
            <TransitionLink
              href="/"
              onClick={onClose}
              className="whitespace-nowrap font-serif text-base sm:text-lg tracking-[0.18em] sm:tracking-[0.22em] uppercase"
            >
              {siteConfig.studioName}
            </TransitionLink>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="nav-underline min-h-[44px] min-w-[44px] cursor-pointer inline-flex items-center justify-end text-[11px] tracking-[0.2em] uppercase font-medium transition-opacity duration-300 hover:opacity-70"
            >
              Close
            </button>
          </div>

          <nav aria-label="Mobile menu navigation" className="my-auto py-8 sm:py-12">
            <ul className="space-y-3 sm:space-y-5">
              {siteConfig.navigation.map((item, idx) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));

                return (
                  <motion.li
                    key={item.href}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.45,
                      delay: shouldReduceMotion ? 0 : 0.06 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <TransitionLink
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive ? "page" : undefined}
                      className={`inline-flex min-h-[48px] items-center py-1 font-serif text-3xl sm:text-4xl tracking-tight transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground [@media(hover:hover)]:hover:translate-x-2 motion-reduce:transition-none motion-reduce:hover:translate-x-0 ${
                        isActive ? "text-foreground" : "text-walnut"
                      }`}
                    >
                      {item.label}
                    </TransitionLink>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 border-t border-limestone pt-5 sm:pt-6 space-y-3">
            <p className="text-xs leading-relaxed text-walnut max-w-xs">
              {siteConfig.tagline}
            </p>
            {siteConfig.contact.email && (
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="block text-xs tracking-[0.14em] uppercase text-foreground"
              >
                {siteConfig.contact.email}
              </a>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
