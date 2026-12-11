import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/site";
import { RevealText } from "@/components/motion/RevealText";
import { ImageReveal } from "@/components/motion/ImageReveal";
import TransitionLink from "@/components/motion/TransitionLink";

export function PhilosophySection() {
  return (
    <section
      aria-labelledby="philosophy-heading"
      className="mx-auto max-w-[90rem] px-5 sm:px-6 py-16 sm:py-20 md:px-12 md:py-36 lg:px-16 lg:py-44"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6 space-y-6 sm:space-y-8">
          <RevealText>
            <h2
              id="philosophy-heading"
              className="display-heading text-foreground max-w-xl"
            >
              {homeContent.philosophy.headline}
            </h2>
          </RevealText>

          <RevealText delay={0.08} className="space-y-5 max-w-lg">
            {homeContent.philosophy.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="editorial-body text-walnut">
                {paragraph}
              </p>
            ))}
          </RevealText>

          <RevealText delay={0.14}>
            <TransitionLink
              href={homeContent.philosophy.ctaHref}
              className="editorial-link text-foreground"
            >
              <span>{homeContent.philosophy.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            </TransitionLink>
          </RevealText>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <ImageReveal className="relative aspect-[3/4] w-full bg-surface">
            <Image
              src={homeContent.philosophy.image.src}
              alt={homeContent.philosophy.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}
