import Image from "next/image";
import { homeContent } from "@/content/site";
import { RevealText } from "@/components/motion/RevealText";

export function StudioStatement() {
  return (
    <section
      aria-label="Studio Statement"
      className="relative flex min-h-[60vh] md:min-h-[76vh] w-full items-center justify-center overflow-hidden bg-foreground text-background"
    >
      <Image
        src={homeContent.statement.image.src}
        alt={homeContent.statement.image.alt}
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-foreground/45"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center md:px-12">
        <RevealText>
          <blockquote className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.15] tracking-tight text-background font-light italic">
            “{homeContent.statement.quote}”
          </blockquote>
        </RevealText>
      </div>
    </section>
  );
}
