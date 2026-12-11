"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
  as?: "div" | "span" | "p" | "h1" | "h2" | "h3";
}

export function RevealText({
  children,
  className = "",
  delay = 0,
  immediate = false,
  as: Tag = "div",
}: RevealTextProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const animVars: gsap.TweenVars = {
        y: 22,
        opacity: 0,
        duration: 0.95,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
      };

      if (!immediate) {
        animVars.scrollTrigger = {
          trigger: el,
          start: "top 88%",
          once: true,
        };
      }

      gsap.from(el, animVars);
    }, ref);

    return () => ctx.revert();
  }, [delay, immediate]);

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={className}
    >
      {children}
    </Tag>
  );
}
