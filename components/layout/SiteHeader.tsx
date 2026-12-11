"use client";

import { useEffect, useState } from "react";
import TransitionLink from "@/components/motion/TransitionLink";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/content/site";
import { MobileMenu } from "./MobileMenu";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectHero =
    pathname.startsWith("/projects/") && pathname !== "/projects";
  const hasDarkHero = isHome || isProjectHero;

  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isTransparent = hasDarkHero && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ease-out ${
          isTransparent
            ? "bg-transparent text-background"
            : "bg-background/95 text-foreground backdrop-blur-sm border-b border-limestone/60"
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-[90rem] items-center justify-between px-5 sm:px-6 md:px-12 lg:px-16">
          <TransitionLink
            href="/"
            className="whitespace-nowrap font-serif text-base sm:text-lg md:text-xl tracking-[0.18em] sm:tracking-[0.22em] uppercase font-normal transition-opacity duration-300 hover:opacity-75"
          >
            {siteConfig.studioName}
          </TransitionLink>

          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-10 lg:gap-12">
              {siteConfig.navigation.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));

                return (
                  <li key={item.href}>
                    <TransitionLink
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`nav-underline pb-1.5 text-[11px] tracking-[0.2em] uppercase font-medium transition-opacity duration-300 hover:opacity-100 ${
                        isActive ? "opacity-100" : "opacity-75"
                      }`}
                    >
                      {item.label}
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden nav-underline inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-end text-[11px] tracking-[0.2em] uppercase font-medium transition-opacity duration-300 hover:opacity-75"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setOpenForPath(null)} />
    </>
  );
}
