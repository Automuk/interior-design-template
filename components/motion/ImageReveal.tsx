"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function ImageReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const media = container.querySelector("img");

    const ctx = gsap.context(() => {
      const clipVars: gsap.TweenVars = {
        clipPath: "inset(8% 0% 0% 0%)",
        opacity: 0.85,
        duration: 1.15,
        delay,
        ease: "power3.out",
        clearProps: "clipPath,opacity",
      };

      if (!immediate) {
        clipVars.scrollTrigger = {
          trigger: container,
          start: "top 86%",
          once: true,
        };
      }

      gsap.from(container, clipVars);

      if (media) {
        const scaleVars: gsap.TweenVars = {
          scale: 1.06,
          duration: 1.35,
          delay,
          ease: "power3.out",
          clearProps: "transform",
        };

        if (!immediate) {
          scaleVars.scrollTrigger = {
            trigger: container,
            start: "top 86%",
            once: true,
          };
        }

        gsap.from(media, scaleVars);
      }
    }, containerRef);

    return () => ctx.revert();
  }, [delay, immediate]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
