import { homeContent, processStages } from "@/content/site";
import { RevealText } from "@/components/motion/RevealText";

export function ProcessSection() {
  return (
    <section
      aria-labelledby="process-heading"
      className="bg-surface/65 border-t border-limestone/80"
    >
      <div className="mx-auto max-w-[90rem] px-6 py-24 md:px-12 md:py-36 lg:px-16">
        <div className="max-w-2xl mb-16 md:mb-24">
          <RevealText>
            <h2 id="process-heading" className="display-heading text-foreground">
              {homeContent.process.heading}
            </h2>
          </RevealText>
        </div>

        <ol className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {processStages.map((stage, index) => (
            <li
              key={stage.number}
              className="border-t border-foreground/20 pt-7 space-y-4"
            >
              <RevealText delay={index * 0.06}>
                <span className="block font-serif text-3xl text-walnut font-light">
                  {stage.number}
                </span>
                <h3 className="mt-4 font-serif text-2xl md:text-[1.75rem] text-foreground">
                  {stage.title}
                </h3>
                <p className="mt-3 editorial-body text-walnut">
                  {stage.summary}
                </p>
              </RevealText>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
