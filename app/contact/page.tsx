import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { RevealText } from "@/components/motion/RevealText";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Initiate a residential interior architecture commission or design consultation with ATELIER / FORM.",
  ...(siteConfig.siteUrl ? { alternates: { canonical: "/contact" } } : {}),
};

export default function ContactPage() {
  const hasRealContactDetails =
    Boolean(siteConfig.contact.email) ||
    Boolean(siteConfig.contact.phone) ||
    Boolean(siteConfig.contact.whatsappUrl) ||
    Boolean(siteConfig.contact.regionLabel);

  return (
    <PageTransition>
      <section className="mx-auto max-w-[90rem] px-5 sm:px-6 pt-28 pb-16 sm:pt-32 sm:pb-24 md:px-12 md:pt-48 md:pb-36 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <RevealText immediate>
              <h1 className="display-hero text-foreground">
                Let&apos;s create something meaningful.
              </h1>
            </RevealText>

            <RevealText immediate delay={0.08}>
              <p className="editorial-body text-walnut max-w-md">
                Share an outline of your residence, timeline, and architectural
                aspirations. We review every new commission carefully before
                arranging an initial conversation.
              </p>
            </RevealText>

            <div className="border-t border-limestone pt-8 space-y-5">
              {hasRealContactDetails ? (
                <>
                  <p className="meta-label text-walnut">
                    Direct Studio Contact
                  </p>
                  <div className="space-y-2.5 text-sm text-foreground">
                    {siteConfig.contact.email && (
                      <p>
                        <a href={`mailto:${siteConfig.contact.email}`}>
                          {siteConfig.contact.email}
                        </a>
                      </p>
                    )}
                    {siteConfig.contact.phone && (
                      <p>
                        <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}>
                          {siteConfig.contact.phone}
                        </a>
                      </p>
                    )}
                    {siteConfig.contact.whatsappUrl && (
                      <p>
                        <a
                          href={siteConfig.contact.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-foreground"
                        >
                          WhatsApp Studio
                        </a>
                      </p>
                    )}
                    {siteConfig.contact.regionLabel && (
                      <p className="pt-2 text-xs tracking-[0.14em] uppercase text-walnut">
                        {siteConfig.contact.regionLabel}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <div className="space-y-2">
                  <p className="meta-label text-walnut">
                    Configuration Notice
                  </p>
                  <p className="text-sm leading-relaxed text-walnut max-w-sm">
                    Direct studio email, telephone, WhatsApp, and submission
                    handling are intentionally unpopulated until real studio
                    credentials are added in{" "}
                    <code className="font-mono text-xs text-foreground">
                      content/site.ts
                    </code>
                    .
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
