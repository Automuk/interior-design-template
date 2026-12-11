import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/site";
import { getFeaturedProjects } from "@/content/projects";
import { RevealText } from "@/components/motion/RevealText";
import { ProjectCard } from "@/components/projects/ProjectCard";
import TransitionLink from "@/components/motion/TransitionLink";

export function FeaturedProjects() {
  const featured = getFeaturedProjects().slice(0, 4);

  const layoutSlots = [
    {
      gridClass: "md:col-span-7",
      aspectClass: "aspect-[16/10]",
      sizes: "(max-width: 768px) 100vw, 58vw",
    },
    {
      gridClass: "md:col-span-4 md:col-start-9 md:mt-20",
      aspectClass: "aspect-[4/5] md:aspect-[3/4]",
      sizes: "(max-width: 768px) 100vw, 34vw",
    },
    {
      gridClass: "md:col-span-5 md:col-start-2 md:mt-12",
      aspectClass: "aspect-[4/3]",
      sizes: "(max-width: 768px) 100vw, 42vw",
    },
    {
      gridClass: "md:col-span-5 md:col-start-8 md:-mt-8",
      aspectClass: "aspect-[4/5] md:aspect-[3/4]",
      sizes: "(max-width: 768px) 100vw, 42vw",
    },
  ];

  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="border-t border-limestone/80 mx-auto max-w-[90rem] px-5 sm:px-6 py-16 sm:py-20 md:px-12 md:py-36 lg:px-16"
    >
      <div className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-end md:justify-between mb-12 md:mb-24">
        <div className="max-w-xl">
          <RevealText>
            <h2
              id="featured-projects-heading"
              className="display-heading text-foreground"
            >
              {homeContent.featuredProjects.heading}
            </h2>
          </RevealText>
        </div>

        <RevealText delay={0.08} className="max-w-sm">
          <p className="editorial-body text-walnut">
            {homeContent.featuredProjects.intro}
          </p>
        </RevealText>
      </div>

      <div className="grid grid-cols-1 gap-y-12 sm:gap-y-16 md:grid-cols-12 md:gap-x-8 md:gap-y-20">
        {featured.map((project, index) => {
          const slot = layoutSlots[index] ?? layoutSlots[0];
          return (
            <div key={project.slug} className={slot.gridClass}>
              <ProjectCard
                project={project}
                aspectClass={slot.aspectClass}
                sizes={slot.sizes}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-14 sm:mt-20 md:mt-28 flex justify-start md:justify-end">
        <TransitionLink
          href={homeContent.featuredProjects.ctaHref}
          className="editorial-link text-foreground"
        >
          <span>{homeContent.featuredProjects.ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
        </TransitionLink>
      </div>
    </section>
  );
}
