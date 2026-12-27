"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone } from "lucide-react";
import { WhatsAppGlyph } from "./WhatsAppGlyph";
import { contactEmailHref, site, telHref, waDisplay, waHref } from "@/data/site";
import { DirectionalArrow } from "./ui";
import type { SiteContent } from "@/types/site";
import { localePrefix } from "@/lib/locale";

/**
 * The site-wide contact block above the footer. Hidden on the contact page
 * itself, where the same actions are already the whole page.
 */
export function ContactBand({ content }: { content: SiteContent }) {
  const pathname = usePathname() || "";
  const normalized = pathname.replace(/\/+$/, "");

  const basePath = localePrefix(content.locale);

  if (normalized === `${basePath}/contact`) return null;
  const details = site.contact;

  return (
    <section
      aria-labelledby="contact-band-title"
      className="border-t border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-900/30"
    >
      <div className="container-page py-10 sm:py-14">
        <div className="relative overflow-hidden rounded-2xl border border-ink-800 bg-ink-900 px-6 py-8 text-white sm:px-10 sm:py-10">
          <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 id="contact-band-title" className="heading-section text-white">
                {content.contact.band.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-300 sm:text-base">
                {content.contact.band.text}
              </p>
              <a
                href={contactEmailHref}
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink-200 transition-colors hover:text-accent-300"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span dir="ltr" className="break-all">
                  {details.email}
                </span>
              </a>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {details.phones.map((phone) => (
                <a key={phone} href={telHref(phone)} className="btn btn-on-dark">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{content.contact.callLabel}</span>
                  <bdi dir="ltr" className="text-xs font-semibold opacity-80">
                    {phone}
                  </bdi>
                </a>
              ))}
              {details.whatsappNumbers.map((number) => (
                <a
                  key={number}
                  href={waHref(number)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-on-dark"
                >
                  <WhatsAppGlyph className="h-5 w-5" />
                  <span>{content.contact.whatsappLabel}</span>
                  <bdi dir="ltr" className="text-xs font-semibold opacity-80">
                    {waDisplay(number)}
                  </bdi>
                </a>
              ))}
              <Link href={`${basePath}/contact/`} className="btn btn-accent">
                <span>{content.contact.band.cta}</span>
                <DirectionalArrow dir={content.dir} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
