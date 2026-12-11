import Image from "next/image";
import type { Project } from "@/content/projects";
import { RevealText } from "@/components/motion/RevealText";

interface ProjectHeroProps {
  project: Project;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <section className="relative flex min-h-[72svh] sm:min-h-[78svh] md:min-h-[88svh] w-full items-end overflow-hidden bg-foreground text-background">
      <Image
        src={project.heroImage.src}
        alt={project.heroImage.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-foreground/45 via-foreground/15 to-foreground/75"
      />

      <div className="relative z-10 mx-auto w-full max-w-[90rem] px-5 sm:px-6 pb-10 pt-28 sm:pb-12 sm:pt-36 md:px-12 md:pb-16 lg:px-16">
        <RevealText immediate>
          <h1 className="display-hero max-w-4xl text-background">
            {project.title}
          </h1>
        </RevealText>

        <RevealText immediate delay={0.08}>
          <p className="mt-4 text-xs tracking-[0.16em] uppercase text-background/85">
            {project.location} · {project.category} · {project.year}
          </p>
        </RevealText>
      </div>
    </section>
  );
}
