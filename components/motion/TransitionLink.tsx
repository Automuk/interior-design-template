"use client";

import type { ComponentProps } from "react";
import { usePageTransition } from "./PageTransitionProvider";

type TransitionLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
};

/**
 * Drop-in replacement for Next <Link> that immediately triggers the 4-pillar
 * page transition on click and holds until the destination page has loaded.
 */
export default function TransitionLink({
  href,
  onClick,
  onMouseEnter,
  onTouchStart,
  children,
  ...props
}: TransitionLinkProps) {
  const { navigate, prefetch } = usePageTransition();

  const isExternalOrSpecial =
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#");

  return (
    <a
      href={href}
      onMouseEnter={(e) => {
        if (!isExternalOrSpecial) {
          prefetch(href);
        }
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        if (!isExternalOrSpecial) {
          prefetch(href);
        }
        onTouchStart?.(e);
      }}
      onClick={(e) => {
        if (
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          props.target === "_blank" ||
          props.download !== undefined ||
          isExternalOrSpecial
        ) {
          onClick?.(e);
          return;
        }
        e.preventDefault();
        onClick?.(e);
        navigate(href);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
