import Image from "next/image";
import type { ProjectImage } from "@/content/projects";
import { ImageReveal } from "@/components/motion/ImageReveal";

interface ProjectGalleryProps {
  images: ProjectImage[];
}

export function ProjectGallery({ images }: ProjectGalleryProps) {
  const aspectMap: Record<ProjectImage["aspect"], string> = {
    wide: "aspect-[16/9]",
    landscape: "aspect-[4/3]",
    portrait: "aspect-[3/4]",
    square: "aspect-square",
  };

  return (
    <div className="space-y-12 sm:space-y-16 md:space-y-28">
      {images.map((item, idx) => {
        const aspectClass = aspectMap[item.aspect] ?? "aspect-[4/3]";

        if (item.layout === "full") {
          return (
            <figure key={`${item.src}-${idx}`} className="space-y-4">
              <ImageReveal className={`relative w-full bg-surface ${aspectClass}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 90vw"
                  className="object-cover"
                />
              </ImageReveal>
              {item.caption && (
                <figcaption className="text-xs tracking-[0.06em] text-walnut">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          );
        }

        const isLeft = item.layout !== "right-wide";

        return (
          <div
            key={`${item.src}-${idx}`}
            className="grid grid-cols-1 md:grid-cols-12"
          >
            <figure
              className={`space-y-4 ${
                isLeft
                  ? "md:col-span-8 md:col-start-1"
                  : "md:col-span-8 md:col-start-5"
              }`}
            >
              <ImageReveal className={`relative w-full bg-surface ${aspectClass}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover"
                />
              </ImageReveal>
              {item.caption && (
                <figcaption className="text-xs tracking-[0.06em] text-walnut">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          </div>
        );
      })}
    </div>
  );
}
