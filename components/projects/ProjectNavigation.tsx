import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/content/projects";
import TransitionLink from "@/components/motion/TransitionLink";

interface ProjectNavigationProps {
  previous: Project;
  next: Project;
}

export function ProjectNavigation({ previous, next }: ProjectNavigationProps) {
  return (
    <nav
      aria-label="Adjacent projects"
      className="border-t border-limestone mx-auto max-w-[90rem] px-5 sm:px-6 py-12 sm:py-16 md:px-12 md:py-24 lg:px-16"
    >
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-8">
        <TransitionLink
          href={`/projects/${previous.slug}`}
          className="group flex flex-col items-start gap-2.5 sm:gap-3 py-1 focus-visible:outline-offset-8"
        >
          <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-walnut transition-colors duration-300 group-hover:text-foreground">
            <ArrowLeft
              className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:-translate-x-1.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
            <span>Previous Project</span>
          </span>
          <span className="font-serif text-2xl md:text-3xl text-foreground transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:translate-x-1 group-hover:text-walnut motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
            {previous.title}
          </span>
        </TransitionLink>

        <TransitionLink
          href={`/projects/${next.slug}`}
          className="group flex flex-col items-start sm:items-end gap-2.5 sm:gap-3 border-t border-limestone/60 pt-8 sm:border-t-0 sm:pt-1 py-1 sm:text-right focus-visible:outline-offset-8"
        >
          <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-walnut transition-colors duration-300 group-hover:text-foreground">
            <span>Next Project</span>
            <ArrowRight
              className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:translate-x-1.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </span>
          <span className="font-serif text-2xl md:text-3xl text-foreground transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:-translate-x-1 group-hover:text-walnut motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
            {next.title}
          </span>
        </TransitionLink>
      </div>
    </nav>
  );
}
