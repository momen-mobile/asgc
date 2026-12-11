"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { contactEmailHref, site } from "@/data/site";
import { DirectionalArrow } from "./ui";
import type { SiteContent } from "@/types/site";

/**
 * The site-wide contact block above the footer. Hidden on the contact page
 * itself, where the same call to action is already the whole page.
 */
export function ContactBand({ content }: { content: SiteContent }) {
  const pathname = usePathname() || "";
  const normalized = pathname.replace(/\/+$/, "");

  if (normalized === "/contact" || normalized === "/en/contact") return null;

  const basePath = content.locale === "en" ? "/en" : "";

  return (
    <section
      aria-labelledby="contact-band-title"
      className="border-t border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-900/30"
    >
      <div className="container-page py-10 sm:py-14">
        <div className="relative overflow-hidden rounded-2xl border border-ink-800 bg-ink-900 px-6 py-8 text-white sm:px-10 sm:py-10">
          <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="contact-band-title" className="heading-section text-white">
                {content.contact.band.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-300 sm:text-base">
                {content.contact.band.text}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href={`${basePath}/contact/`} className="btn btn-accent">
                <span>{content.contact.band.cta}</span>
                <DirectionalArrow dir={content.dir} />
              </Link>
              <a
                href={contactEmailHref}
                className="btn border-white/25 bg-transparent text-white hover:bg-white/10"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span dir="ltr" className="text-sm">
                  {site.contact.email}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
