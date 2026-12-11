import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ImageReveal } from "@/components/motion/ImageReveal";
import TransitionLink from "@/components/motion/TransitionLink";

interface ProjectCardProps {
  project: Project;
  aspectClass?: string;
  sizes?: string;
  showCategory?: boolean;
  priority?: boolean;
}

export function ProjectCard({
  project,
  aspectClass = "aspect-[4/3]",
  sizes = "(max-width: 768px) 100vw, 50vw",
  showCategory = false,
  priority = false,
}: ProjectCardProps) {
  return (
    <article>
      <TransitionLink
        href={`/projects/${project.slug}`}
        className="group block focus-visible:outline-offset-8"
      >
        <ImageReveal className={`relative w-full bg-surface ${aspectClass}`}>
          <Image
            src={project.thumbnail.src}
            alt={project.thumbnail.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] group-focus-visible:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </ImageReveal>

        <div className="mt-4 sm:mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="space-y-1 sm:space-y-1.5 min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl md:text-[1.75rem] leading-tight tracking-tight text-foreground transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
              {project.title}
            </h3>
            <p className="text-xs tracking-[0.12em] uppercase text-walnut">
              {project.location}
              {showCategory ? ` · ${project.category}` : ""} · {project.year}
            </p>
          </div>

          <span className="nav-underline self-start sm:mt-1 inline-flex shrink-0 items-center gap-1.5 pb-1 text-[11px] tracking-[0.18em] uppercase text-foreground transition-opacity duration-300 group-hover:opacity-100">
            <span>View Project</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </span>
        </div>
      </TransitionLink>
    </article>
  );
}
