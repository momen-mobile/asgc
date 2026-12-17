import Link from "next/link";
import { ArrowLeft, ArrowRight, Home } from "lucide-react";
import type { NavItem, NotFoundContent } from "@/types/site";

/**
 * Branded 404. The static export ships one 404.html for every unknown path, so
 * both languages are rendered and an inline script in <head> picks one before
 * the first paint (see app/global-not-found.tsx). Without JavaScript the Arabic
 * block stays visible, which is the right default for an Arabic-first site.
 */
function Block({
  content,
  locale,
  nav,
  contactLabel,
}: {
  content: NotFoundContent;
  locale: "ar" | "en";
  nav: NavItem[];
  contactLabel: string;
}) {
  const dir = locale === "en" ? "ltr" : "rtl";
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;
  const homeHref = locale === "en" ? "/en/" : "/";
  const contactHref = locale === "en" ? "/en/contact/" : "/contact/";

  return (
    <div
      data-locale-block={locale}
      dir={dir}
      className="notfound-locale min-h-screen flex-col bg-white text-ink-900 dark:bg-ink-950 dark:text-ink-50"
    >
      <header className="border-b border-ink-200 dark:border-ink-800">
        <div className="container-page flex flex-wrap items-center gap-x-3 gap-y-2 py-2.5 sm:py-3">
          <Link href={homeHref} className="flex shrink-0 items-center">
            <img
              src="/assets/asgc-lockup.png"
              alt="ASGC"
              width={1600}
              height={598}
              className="brand-lockup block dark:hidden"
            />
            <img
              src="/assets/asgc-lockup-inverse.png"
              alt=""
              width={1600}
              height={598}
              aria-hidden="true"
              className="brand-lockup hidden dark:block"
            />
          </Link>
          {/* Same five destinations as every other page, so a visitor who
              mistyped a URL still sees the site, not a dead end. */}
          <nav
            aria-label={content.title}
            className="order-last w-full lg:order-none lg:ms-4 lg:w-auto"
          >
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-600 transition-colors hover:text-accent-600 dark:text-ink-300 dark:hover:text-accent-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ms-auto flex items-center gap-x-3">
            <Link href={contactHref} className="btn btn-primary btn-sm hidden sm:inline-flex">
              <span>{contactLabel}</span>
              <Arrow className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={content.switchHref}
              hrefLang={locale === "en" ? "ar" : "en"}
              className="text-sm font-semibold text-ink-600 transition-colors hover:text-accent-600 dark:text-ink-300 dark:hover:text-accent-400"
            >
              {content.switchLabel}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex flex-1 items-center">
        <div className="container-page py-16 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p
              aria-hidden="true"
              className="font-mono text-6xl font-extrabold text-ink-200 sm:text-8xl dark:text-ink-800"
            >
              404
            </p>
            <span className="eyebrow mt-4">{content.eyebrow}</span>
            <h1 className="heading-page mt-4 text-ink-900 dark:text-white">
              {content.title}
            </h1>
            <p className="lede mt-3 text-ink-600 dark:text-ink-300">{content.text}</p>

            <div className="mt-8 flex justify-center">
              <Link href={homeHref} className="btn btn-primary">
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>{content.homeLabel}</span>
              </Link>
            </div>

            <nav aria-label={content.title} className="mt-8">
              <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-semibold">
                {content.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-ink-600 transition-colors hover:text-accent-600 dark:text-ink-300 dark:hover:text-accent-400"
                    >
                      <span>{link.label}</span>
                      <Arrow className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </main>

      <footer className="border-t border-ink-200 py-6 dark:border-ink-800">
        <p className="container-page text-center text-xs text-ink-500 dark:text-ink-400">
          © 2026 ASGC
        </p>
      </footer>
    </div>
  );
}

export function NotFoundView({
  ar,
  en,
  arNav,
  enNav,
  arContactLabel,
  enContactLabel,
}: {
  ar: NotFoundContent;
  en: NotFoundContent;
  arNav: NavItem[];
  enNav: NavItem[];
  arContactLabel: string;
  enContactLabel: string;
}) {
  return (
    <>
      <Block
        content={ar}
        locale="ar"
        nav={arNav}
        contactLabel={arContactLabel}
      />
      <Block
        content={en}
        locale="en"
        nav={enNav}
        contactLabel={enContactLabel}
      />
    </>
  );
}
