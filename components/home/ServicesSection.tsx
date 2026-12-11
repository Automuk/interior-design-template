"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { homeContent, servicesList } from "@/content/site";
import { RevealText } from "@/components/motion/RevealText";
import TransitionLink from "@/components/motion/TransitionLink";

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string | null>(servicesList[0]?.id ?? null);
  const shouldReduceMotion = useReducedMotion();

  const toggleService = (id: string) => {
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <section
      aria-labelledby="services-heading"
      className="border-t border-limestone/80 mx-auto max-w-[90rem] px-6 py-24 md:px-12 md:py-36 lg:px-16"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4 space-y-5">
          <RevealText>
            <h2 id="services-heading" className="display-heading text-foreground">
              {homeContent.services.heading}
            </h2>
          </RevealText>
          <RevealText delay={0.08}>
            <p className="editorial-body text-walnut max-w-sm">
              {homeContent.services.intro}
            </p>
          </RevealText>
          <div className="pt-2">
            <TransitionLink
              href={homeContent.services.ctaHref}
              className="editorial-link text-foreground"
            >
              <span>{homeContent.services.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ul className="divide-y divide-limestone border-y border-limestone">
            {servicesList.map((service) => {
              const isOpen = activeId === service.id;
              const panelId = `service-panel-${service.id}`;

              return (
                <li key={service.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleService(service.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left transition-colors duration-300 focus-visible:outline-offset-4"
                  >
                    <div className="flex items-baseline gap-5 md:gap-8">
                      <span className="text-[11px] tracking-[0.2em] text-walnut font-sans transition-colors duration-300 group-hover:text-foreground">
                        {service.number}
                      </span>
                      <span className="font-serif text-2xl md:text-3xl lg:text-[2.15rem] leading-tight text-foreground transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                        {service.title}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isOpen
                          ? "border-foreground bg-foreground text-background"
                          : "border-transparent text-walnut group-hover:border-limestone group-hover:bg-surface/80 group-hover:text-foreground"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4 stroke-[1.25] transition-transform duration-300" />
                      ) : (
                        <Plus className="h-4 w-4 stroke-[1.25] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-90 motion-reduce:transition-none motion-reduce:group-hover:rotate-0" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.42,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pl-9 md:pl-12 pr-6 max-w-xl space-y-4">
                          <p className="editorial-body text-walnut">
                            {service.summary}
                          </p>
                          <TransitionLink
                            href={`/services#${service.id}`}
                            className="editorial-link text-foreground"
                          >
                            <span>Service scope</span>
                            <ArrowRight className="h-3 w-3 stroke-[1.5]" aria-hidden="true" />
                          </TransitionLink>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
