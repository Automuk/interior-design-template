import type { Project } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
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
      gridClass: "md:col-span-5 md:col-start-1 md:mt-10",
      aspectClass: "aspect-[4/3]",
      sizes: "(max-width: 768px) 100vw, 42vw",
    },
    {
      gridClass: "md:col-span-6 md:col-start-7 md:-mt-8",
      aspectClass: "aspect-[4/3]",
      sizes: "(max-width: 768px) 100vw, 50vw",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-y-12 sm:gap-y-16 md:grid-cols-12 md:gap-x-8 md:gap-y-24">
      {projects.map((project, index) => {
        const slot = layoutSlots[index % layoutSlots.length];
        return (
          <div key={project.slug} className={slot.gridClass}>
            <ProjectCard
              project={project}
              aspectClass={slot.aspectClass}
              sizes={slot.sizes}
              showCategory
              priority={index === 0}
            />
          </div>
        );
      })}
    </div>
  );
}
