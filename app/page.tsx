import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { HeroSection } from "@/components/home/HeroSection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { StudioStatement } from "@/components/home/StudioStatement";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PhilosophySection />
      <FeaturedProjects />
      <ServicesSection />
      <ProcessSection />
      <StudioStatement />
      <ContactSection />
    </>
  );
}
