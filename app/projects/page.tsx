import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ContactSection } from "@/components/home/ContactSection";
import { RevealText } from "@/components/motion/RevealText";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected residential interior architecture commissions and sample portfolio studies by ATELIER / FORM.",
  ...(siteConfig.siteUrl ? { alternates: { canonical: "/projects" } } : {}),
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-[90rem] px-5 sm:px-6 pt-28 pb-12 sm:pt-32 sm:pb-16 md:px-12 md:pt-48 md:pb-24 lg:px-16">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <RevealText immediate>
              <h1 className="display-hero text-foreground">
                Residences shaped by light and stone.
              </h1>
            </RevealText>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <RevealText immediate delay={0.08}>
              <p className="editorial-body text-walnut">
                Each entry below presents a sample architectural narrative,
                material palette, and spatial sequence ready to be replaced with
                commissioned studio photography and verified project data.
              </p>
            </RevealText>
          </div>
        </div>
      </section>

      <section
        aria-label="Project archive"
        className="mx-auto max-w-[90rem] px-5 sm:px-6 pb-16 sm:pb-24 md:px-12 md:pb-36 lg:px-16"
      >
        <ProjectGrid projects={projects} />
      </section>

      <div className="border-t border-limestone/80">
        <ContactSection />
      </div>
    </PageTransition>
  );
}
