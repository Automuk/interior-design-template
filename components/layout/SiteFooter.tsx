import TransitionLink from "@/components/motion/TransitionLink";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";

export function SiteFooter() {
  const hasDirectContact =
    Boolean(siteConfig.contact.email) ||
    Boolean(siteConfig.contact.phone) ||
    Boolean(siteConfig.contact.whatsappUrl) ||
    siteConfig.socialLinks.length > 0;

  return (
    <footer className="border-t border-limestone bg-background text-foreground">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-6 md:px-12 lg:px-16 pt-14 pb-10 md:pt-24 md:pb-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 space-y-4 md:space-y-5">
            <TransitionLink
              href="/"
              className="inline-block font-serif text-lg sm:text-xl tracking-[0.2em] sm:tracking-[0.22em] uppercase"
            >
              {siteConfig.studioName}
            </TransitionLink>
            <p className="editorial-body max-w-sm text-walnut">
              {siteConfig.shortDescription}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3 md:space-y-4">
            <p className="meta-label text-walnut">Navigation</p>
            <ul className="space-y-1.5 md:space-y-3">
              <li>
                <TransitionLink
                  href="/"
                  className="nav-underline inline-block py-1.5 md:py-0.5 text-sm text-foreground transition-colors duration-300 hover:text-walnut"
                >
                  Home
                </TransitionLink>
              </li>
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <TransitionLink
                    href={item.href}
                    className="nav-underline inline-block py-1.5 md:py-0.5 text-sm text-foreground transition-colors duration-300 hover:text-walnut"
                  >
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-5">
            <p className="meta-label text-walnut">Commissions</p>
            <p className="text-sm leading-relaxed text-walnut max-w-xs">
              For residential commissions, renovations, and architectural consultations.
            </p>
            <div>
              <TransitionLink href="/contact" className="editorial-link text-foreground">
                <span>Start a project</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
              </TransitionLink>
            </div>

            {hasDirectContact && (
              <div className="pt-4 space-y-2 text-sm text-walnut">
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
                    >
                      WhatsApp
                    </a>
                  </p>
                )}
                {siteConfig.socialLinks.length > 0 && (
                  <ul className="flex flex-wrap gap-5 pt-2">
                    {siteConfig.socialLinks.map((social) => (
                      <li key={social.href}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs tracking-[0.14em] uppercase"
                        >
                          {social.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 md:mt-16 flex flex-col gap-3 border-t border-limestone/70 pt-8 text-xs text-walnut sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.studioName}. Placeholder studio identity.
          </p>
          {siteConfig.contact.regionLabel ? (
            <p className="tracking-[0.14em] uppercase text-[11px]">
              {siteConfig.contact.regionLabel}
            </p>
          ) : (
            <p className="tracking-[0.14em] uppercase text-[11px]">
              Residential Interior Architecture
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
