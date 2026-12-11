"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Home } from "lucide-react";
import type { NotFoundContent } from "@/types/site";

/**
 * Branded 404. The static export serves this page for every unknown path, so it
 * also normalises the path: a request for /EN/About/ is sent to /en/about/
 * instead of dead-ending, which a static host cannot do with a redirect rule
 * that matches any capitalisation.
 */
export function NotFoundView({
  ar,
  en,
  routes,
}: {
  ar: NotFoundContent;
  en: NotFoundContent;
  routes: string[];
}) {
  const [locale, setLocale] = useState<"ar" | "en">("ar");

  useEffect(() => {
    const path = window.location.pathname;
    const lower = path.toLowerCase();

    if (lower !== path) {
      const known = new Set(routes);
      const withSlash = lower.endsWith("/") ? lower : `${lower}/`;
      const target = known.has(withSlash) ? withSlash : known.has(lower) ? lower : null;
      if (target) {
        window.location.replace(target + window.location.search + window.location.hash);
        return;
      }
    }

    const isEnglish = lower === "/en" || lower.startsWith("/en/");
    setLocale(isEnglish ? "en" : "ar");
    document.documentElement.lang = isEnglish ? "en" : "ar";
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";
  }, [routes]);

  const content = locale === "en" ? en : ar;
  const dir = locale === "en" ? "ltr" : "rtl";
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink-900 dark:bg-ink-950 dark:text-ink-50">
      <header className="border-b border-ink-200 dark:border-ink-800">
        <div className="container-page flex h-16 items-center justify-between lg:h-20">
          <Link
            href={locale === "en" ? "/en/" : "/"}
            className="flex items-center gap-2.5"
          >
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white p-1 ring-1 ring-ink-200 dark:ring-ink-800">
              <img
                src="/assets/asgc-mark.png"
                alt=""
                width={40}
                height={40}
                aria-hidden="true"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="text-base font-extrabold sm:text-lg">ASGC</span>
          </Link>
          <Link
            href={content.switchHref}
            hrefLang={locale === "en" ? "ar" : "en"}
            className="text-sm font-semibold text-ink-600 hover:text-accent-600 dark:text-ink-300 dark:hover:text-accent-400"
          >
            {content.switchLabel}
          </Link>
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

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href={locale === "en" ? "/en/" : "/"} className="btn btn-primary">
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>{content.homeLabel}</span>
              </Link>
            </div>

            <nav aria-label={content.eyebrow} className="mt-8">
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
