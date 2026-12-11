"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { homeContent } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (textRef.current) {
        gsap.from(textRef.current.children, {
          y: 26,
          opacity: 0,
          duration: 1.05,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      if (imageWrapRef.current && sectionRef.current) {
        gsap.to(imageWrapRef.current, {
          scale: 1.06,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-[92svh] md:min-h-[100svh] w-full items-end overflow-hidden bg-foreground text-background"
    >
      <div ref={imageWrapRef} className="absolute inset-0 will-change-transform">
        <Image
          src={homeContent.hero.image.src}
          alt={homeContent.hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Subtle architectural contrast scrims for legible ivory typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-foreground/45 via-foreground/15 to-foreground/70"
      />

      <div className="relative z-10 mx-auto w-full max-w-[90rem] px-6 pb-12 pt-32 md:px-12 md:pb-16 lg:px-16 lg:pb-20">
        <div
          ref={textRef}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-3xl space-y-5">
            <h1 className="display-hero text-background">
              {homeContent.hero.headline}
            </h1>
            <p className="editorial-body max-w-lg text-background/90">
              {homeContent.hero.supportingLine}
            </p>
          </div>

          <div className="flex items-center gap-3 pt-4 md:pb-2">
            <span className="h-8 w-px bg-background/60" aria-hidden="true" />
            <span className="text-[11px] tracking-[0.22em] uppercase text-background/85">
              {homeContent.hero.scrollCue}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
