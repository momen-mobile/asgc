import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import type { SiteContent } from "@/types/site";

export function Footer({ content }: { content: SiteContent }) {
  const basePath = content.locale === "en" ? "/en" : "";

  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0f4c81] to-sky-600 text-white dark:from-sky-500 dark:to-blue-600">
                <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6" aria-hidden="true">
                  <path
                    d="M16 4L28 10.5V21.5L16 28L4 21.5V10.5L16 4Z"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 4V16M16 16L27 10.5M16 16L5 10.5M16 16V28"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900 dark:text-white">
                  {content.brand.shortName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {content.brand.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {content.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {content.footer.quickLinksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {content.header.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-600 transition-colors hover:text-[#0f4c81] dark:text-slate-400 dark:hover:text-sky-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {content.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {content.services.items.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`${basePath}/services/${service.slug}`}
                    className="text-slate-600 transition-colors hover:text-[#0f4c81] dark:text-slate-400 dark:hover:text-sky-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {content.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0f4c81] dark:text-sky-400" />
                <a
                  href={`mailto:${content.contact.directInfo.email}`}
                  className="hover:text-[#0f4c81] dark:hover:text-sky-400"
                >
                  {content.contact.directInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0f4c81] dark:text-sky-400" />
                <span dir="ltr">{content.contact.directInfo.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0f4c81] dark:text-sky-400" />
                <span>{content.contact.directInfo.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0f4c81] dark:text-sky-400" />
                <span>{content.contact.directInfo.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>{content.footer.copyright}</p>
          <div className="flex items-center gap-6">
            {content.footer.legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-[#0f4c81] dark:hover:text-sky-400"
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
