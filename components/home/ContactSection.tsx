import { ArrowUpRight } from "lucide-react";
import { homeContent, siteConfig } from "@/content/site";
import { RevealText } from "@/components/motion/RevealText";
import { ActionLink } from "@/components/ui/ActionButton";

export function ContactSection() {
  return (
    <section
      aria-labelledby="contact-invitation-heading"
      className="mx-auto max-w-[90rem] px-5 sm:px-6 py-16 sm:py-24 md:px-12 md:py-40 lg:px-16"
    >
      <div className="mx-auto max-w-3xl text-center space-y-6 sm:space-y-7">
        <RevealText>
          <h2
            id="contact-invitation-heading"
            className="display-heading text-foreground"
          >
            {homeContent.contactInvitation.heading}
          </h2>
        </RevealText>

        <RevealText delay={0.08}>
          <p className="editorial-body mx-auto max-w-lg text-walnut">
            {homeContent.contactInvitation.body}
          </p>
        </RevealText>

        <RevealText delay={0.14} className="pt-3 sm:pt-4 flex flex-wrap items-center justify-center gap-5 sm:gap-8">
          <ActionLink href={homeContent.contactInvitation.ctaHref} variant="solid">
            <span>{homeContent.contactInvitation.ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
          </ActionLink>

          {siteConfig.contact.whatsappUrl && (
            <ActionLink
              href={siteConfig.contact.whatsappUrl}
              variant="underline"
              external
            >
              <span>WhatsApp Enquiry</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            </ActionLink>
          )}
        </RevealText>
      </div>
    </section>
  );
}
