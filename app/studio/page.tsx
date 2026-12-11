import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig, studioContent } from "@/content/site";
import { RevealText } from "@/components/motion/RevealText";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { ContactSection } from "@/components/home/ContactSection";
import { PageTransition } from "@/components/motion/PageTransition";
import TransitionLink from "@/components/motion/TransitionLink";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Philosophy, spatial approach, and material sensibility of ATELIER / FORM residential interior architecture studio.",
  ...(siteConfig.siteUrl ? { alternates: { canonical: "/studio" } } : {}),
};

export default function StudioPage() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-[90rem] px-5 sm:px-6 pt-28 pb-14 sm:pt-32 sm:pb-20 md:px-12 md:pt-48 md:pb-28 lg:px-16">
        <div className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <RevealText immediate>
              <h1 className="display-hero text-foreground">
                {studioContent.headline}
              </h1>
            </RevealText>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <RevealText immediate delay={0.08}>
              <p className="editorial-body text-walnut">
                {studioContent.intro}
              </p>
            </RevealText>
          </div>
        </div>

        <div className="mt-10 sm:mt-16 md:mt-24">
          <ImageReveal immediate className="relative aspect-[16/10] md:aspect-[16/9] w-full bg-surface">
            <Image
              src={studioContent.atelierImage.src}
              alt={studioContent.atelierImage.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 90vw"
              className="object-cover"
            />
          </ImageReveal>
        </div>
      </section>

      {/* Design Principles */}
      <section
        aria-labelledby="studio-principles-heading"
        className="border-t border-limestone/80 mx-auto max-w-[90rem] px-5 sm:px-6 py-16 sm:py-24 md:px-12 md:py-36 lg:px-16"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <RevealText>
              <h2
                id="studio-principles-heading"
                className="display-heading text-foreground"
              >
                Restraint as an architectural discipline.
              </h2>
            </RevealText>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-14">
            {studioContent.pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className="border-t border-limestone pt-6 space-y-3"
              >
                <RevealText delay={index * 0.06}>
                  <h3 className="font-serif text-2xl text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 editorial-body text-walnut">
                    {pillar.body}
                  </p>
                </RevealText>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Atmospheric second visual & practice note */}
      <section className="bg-surface/65 border-t border-limestone/80">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-6 py-16 sm:py-24 md:px-12 md:py-32 lg:px-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <ImageReveal className="relative aspect-[3/4] w-full bg-surface">
                <Image
                  src="/images/philosophy-detail.jpg"
                  alt="Raw white oak bench beside limewashed plaster and limestone plinth in morning light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 space-y-6">
              <RevealText>
                <h2 className="display-subheading text-foreground max-w-xl">
                  Every detail is calibrated in conversation with natural light,
                  regional craft, and permanence.
                </h2>
              </RevealText>
              <RevealText delay={0.08}>
                <p className="editorial-body text-walnut max-w-lg">
                  {studioContent.practiceNote}
                </p>
              </RevealText>
              <RevealText delay={0.14} className="pt-2 flex flex-wrap gap-6 sm:gap-8">
                <TransitionLink href="/services" className="editorial-link text-foreground">
                  <span>Explore services</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                </TransitionLink>
                <TransitionLink href="/projects" className="editorial-link text-foreground">
                  <span>View sample works</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                </TransitionLink>
              </RevealText>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-limestone/80">
        <ContactSection />
      </div>
    </PageTransition>
  );
}
