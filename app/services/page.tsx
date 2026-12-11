import type { Metadata } from "next";
import { servicesList, siteConfig } from "@/content/site";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ContactSection } from "@/components/home/ContactSection";
import { RevealText } from "@/components/motion/RevealText";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential interior architecture, bespoke joinery and furniture, renovation planning, and design consultations at ATELIER / FORM.",
  ...(siteConfig.siteUrl ? { alternates: { canonical: "/services" } } : {}),
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-[90rem] px-6 pt-36 pb-20 md:px-12 md:pt-48 md:pb-28 lg:px-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <RevealText immediate>
              <h1 className="display-hero text-foreground">
                From first sketch to final detail.
              </h1>
            </RevealText>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <RevealText immediate delay={0.08}>
              <p className="editorial-body text-walnut">
                Engagements are tailored to the scale, architectural complexity,
                and rhythm of each residence—from focused pre-acquisition
                advisory to comprehensive architectural execution.
              </p>
            </RevealText>
          </div>
        </div>
      </section>

      <section
        aria-label="Service disciplines"
        className="border-t border-limestone/80 mx-auto max-w-[90rem] px-6 pb-24 md:px-12 md:pb-36 lg:px-16"
      >
        <div className="divide-y divide-limestone">
          {servicesList.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-28 py-14 md:py-20 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16"
            >
              <div className="lg:col-span-5">
                <h2 className="font-serif text-3xl md:text-4xl leading-tight text-foreground">
                  <span className="mr-4 text-xl text-walnut font-light">
                    {service.number}
                  </span>
                  {service.title}
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-7">
                <p className="font-serif text-xl md:text-2xl leading-snug text-foreground max-w-2xl">
                  {service.summary}
                </p>
                <p className="editorial-body text-walnut max-w-2xl">
                  {service.detail}
                </p>

                <div className="pt-2 space-y-3">
                  <p className="meta-label text-walnut">
                    Typical Scope & Expectations
                  </p>
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-2xl">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="border-t border-limestone/70 pt-3 text-sm text-foreground/90"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProcessSection />

      <div className="border-t border-limestone/80">
        <ContactSection />
      </div>
    </PageTransition>
  );
}
