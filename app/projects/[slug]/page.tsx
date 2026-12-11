import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  projects,
  getProjectBySlug,
  getAdjacentProjects,
} from "@/content/projects";
import { siteConfig } from "@/content/site";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectNavigation } from "@/components/projects/ProjectNavigation";
import { ContactSection } from "@/components/home/ContactSection";
import { RevealText } from "@/components/motion/RevealText";
import { PageTransition } from "@/components/motion/PageTransition";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.intro,
    ...(siteConfig.siteUrl
      ? { alternates: { canonical: `/projects/${project.slug}` } }
      : {}),
    openGraph: {
      title: `${project.title} — ${siteConfig.studioName}`,
      description: project.intro,
      images: [
        {
          url: project.heroImage.src,
          alt: project.heroImage.alt,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <PageTransition>
      <article>
        <ProjectHero project={project} />

        {/* Project overview & optional supplied facts */}
        <section className="mx-auto max-w-[90rem] px-5 sm:px-6 py-14 sm:py-20 md:px-12 md:py-32 lg:px-16">
          <div className="grid grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4 space-y-8">
              {project.facts && project.facts.length > 0 && (
                <dl className="divide-y divide-limestone border-y border-limestone">
                  {project.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-6"
                    >
                      <dt className="meta-label text-walnut">
                        {fact.label}
                      </dt>
                      <dd className="text-sm text-foreground sm:text-right">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="space-y-4">
                <p className="meta-label text-walnut">
                  Materials & Craftsmanship
                </p>
                <ul className="space-y-2 text-sm text-walnut">
                  {project.materials.map((material) => (
                    <li key={material} className="border-b border-limestone/50 pb-2">
                      {material}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 lg:col-start-6 space-y-6 sm:space-y-8">
              <RevealText>
                <p className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-[2.1rem] leading-[1.35] sm:leading-[1.32] text-foreground">
                  {project.intro}
                </p>
              </RevealText>

              <RevealText delay={0.08} className="space-y-5 max-w-2xl">
                {project.concept.map((paragraph, idx) => (
                  <p key={idx} className="editorial-body text-walnut">
                    {paragraph}
                  </p>
                ))}
              </RevealText>
            </div>
          </div>
        </section>

        {/* Alternating editorial photography sequence */}
        <section
          aria-label="Project gallery"
          className="mx-auto max-w-[90rem] px-5 sm:px-6 pb-16 sm:pb-24 md:px-12 md:pb-36 lg:px-16"
        >
          <ProjectGallery images={project.gallery} />
        </section>

        <ProjectNavigation previous={previous} next={next} />

        <div className="border-t border-limestone/80">
          <ContactSection />
        </div>
      </article>
    </PageTransition>
  );
}
