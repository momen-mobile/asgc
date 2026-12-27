import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppGlyph } from "./WhatsAppGlyph";
import { localeHome, localePrefix } from "@/lib/locale";
import { BrandLockup } from "./BrandLockup";
import { contactEmailHref, site, telHref, waDisplay, waHref } from "@/data/site";
import type { SiteContent } from "@/types/site";

export function Footer({ content }: { content: SiteContent }) {
  const basePath = localePrefix(content.locale);
  const contact = site.contact;

  return (
    <footer className="border-t border-ink-800 bg-ink-950 text-ink-300">
      <div className="container-page py-12 sm:py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link prefetch={false}
              href={localeHome(content.locale)}
              className="inline-flex items-center rounded-lg"
            >
              {/* The footer is always dark, so it always takes the light lockup.
                  The full four-element lockup, scaled as one piece. */}
              <BrandLockup
                tone="inverse"
                alt={content.brand.name}
                className="brand-lockup-footer"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-500">
              {content.footer.description}
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label={content.footer.quickLinksTitle} className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              {content.footer.quickLinksTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {content.header.nav.map((item) => (
                <li key={item.href}>
                  <Link prefetch={false}
                    href={item.href}
                    className="text-ink-300 transition-colors hover:text-accent-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label={content.footer.servicesTitle} className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              {content.footer.servicesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {content.services.items.map((service) => (
                <li key={service.slug}>
                  <Link prefetch={false}
                    href={`${basePath}/services/${service.slug}/`}
                    className="text-ink-300 transition-colors hover:text-accent-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              {content.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={contactEmailHref}
                  className="inline-flex items-start gap-2.5 text-ink-200 transition-colors hover:text-accent-400"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="break-all">
                    {contact.email}
                  </span>
                </a>
              </li>
              {contact.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={telHref(phone)}
                    className="inline-flex items-start gap-2.5 text-ink-200 transition-colors hover:text-accent-400"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <bdi dir="ltr">{phone}</bdi>
                  </a>
                </li>
              ))}
              {contact.whatsappNumbers.map((number) => (
                <li key={number}>
                  <a
                    href={waHref(number)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-start gap-2.5 text-ink-200 transition-colors hover:text-[#25D366]"
                  >
                    <WhatsAppGlyph className="mt-0.5 h-4 w-4" />
                    <span className="inline-flex items-baseline gap-2">
                      <span>{content.contact.whatsappLabel}</span>
                      <bdi dir="ltr" className="text-ink-300">{waDisplay(number)}</bdi>
                    </span>
                  </a>
                </li>
              ))}
              {contact.address && (
                <li className="flex items-start gap-2.5 text-ink-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{contact.address}</span>
                </li>
              )}
            </ul>

            {(site.links.linkedin || site.links.mapUrl) && (
              <ul className="mt-4 space-y-3 text-sm">
                {site.links.linkedin && (
                  <li>
                    <a
                      href={site.links.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-start gap-2.5 text-ink-200 transition-colors hover:text-accent-400"
                    >
                      <ExternalLink className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  </li>
                )}
                {site.links.mapUrl && (
                  <li>
                    <a
                      href={site.links.mapUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-start gap-2.5 text-ink-200 transition-colors hover:text-accent-400"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{content.contact.addressLabel || "Map"}</span>
                    </a>
                  </li>
                )}
              </ul>
            )}

            <Link prefetch={false} href={`${basePath}/contact/`} className="btn btn-accent btn-sm mt-5">
              {content.contact.navLabel}
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ink-800 pt-6 text-xs text-ink-500 sm:flex-row sm:items-center">
          <p>{content.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            {content.footer.legalLinks.map((link) => (
              <Link prefetch={false}
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-accent-400"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
