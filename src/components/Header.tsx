"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeProvider";
import { DirectionalArrow } from "./ui";
import type { SiteContent } from "@/types/site";

function normalize(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function getSwitchedLocaleHref(pathname: string, currentLocale: "ar" | "en"): string {
  const normalized = normalize(pathname);

  if (currentLocale === "ar") {
    return normalized === "/" ? "/en/" : `/en${normalized}/`;
  }

  if (normalized === "/en" || normalized === "") return "/";
  const stripped = normalized.replace(/^\/en/, "");
  return stripped === "" ? "/" : `${stripped}/`;
}

function isLinkActive(pathname: string, href: string): boolean {
  const path = normalize(pathname);
  const target = normalize(href);
  if (target === "/" || target === "/en") return path === target;
  return path === target || path.startsWith(`${target}/`);
}

export function Header({ content }: { content: SiteContent }) {
  const pathname = usePathname() || (content.locale === "en" ? "/en/" : "/");
  const [mobileOpen, setMobileOpen] = useState(false);

  const switchHref = getSwitchedLocaleHref(pathname, content.locale);
  const homeHref = content.locale === "en" ? "/en/" : "/";
  const basePath = content.locale === "en" ? "/en" : "";
  const contactHref = `${basePath}/contact/`;

  // Close the drawer when the route changes, on Escape, and lock the page
  // behind it while it is open.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-200/80 bg-white/90 backdrop-blur-md dark:border-ink-800/80 dark:bg-ink-950/90">
      <div className="container-page flex h-16 items-center justify-between gap-3 lg:h-20">
        <Link prefetch={false}
          href={homeHref}
          className="flex shrink-0 items-center gap-2.5 rounded-lg py-1 text-ink-900 dark:text-white"
        >
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white p-1 ring-1 ring-ink-200 dark:bg-white dark:ring-ink-800">
            <img
              src="/assets/asgc-mark.png"
              alt=""
              width={40}
              height={40}
              aria-hidden="true"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-extrabold sm:text-lg">
              {content.brand.shortName}
            </span>
            <span className="hidden text-[11px] font-medium text-ink-500 sm:block dark:text-ink-400">
              {content.brand.tagline}
            </span>
          </span>
        </Link>

        <nav aria-label={content.locale === "ar" ? "التنقل الرئيسي" : "Main navigation"} className="hidden items-center gap-1 lg:flex">
          {content.header.nav.map((item) => {
            const active = isLinkActive(pathname, item.href);
            return (
              <Link prefetch={false}
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-accent-50 text-[#182E48] dark:bg-accent-950/50 dark:text-accent-300"
                    : "text-ink-600 hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-ink-900 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link prefetch={false}
            href={contactHref}
            className="btn btn-primary btn-sm hidden xl:inline-flex"
          >
            <span>{content.contact.navLabel}</span>
            <DirectionalArrow dir={content.dir} className="h-3.5 w-3.5" />
          </Link>

          <Link prefetch={false}
            href={switchHref}
            hrefLang={content.locale === "ar" ? "en" : "ar"}
            aria-label={
              content.locale === "ar"
                ? "Switch to English"
                : "التبديل إلى العربية"
            }
            className="icon-btn w-auto gap-1.5 px-2.5 text-xs font-bold"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>{content.header.switchLangLabel}</span>
          </Link>

          <ThemeToggle label={content.header.switchThemeLabel} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? content.header.menuCloseLabel : content.header.menuOpenLabel
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="icon-btn lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink-200 bg-white px-4 pb-6 pt-3 shadow-xl lg:hidden dark:border-ink-800 dark:bg-ink-950"
        >
          <nav
            aria-label={content.locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}
            className="flex flex-col"
          >
            {content.header.nav.map((item) => {
              const active = isLinkActive(pathname, item.href);
              return (
                <Link prefetch={false}
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-12 items-center justify-between rounded-lg px-3 text-base font-semibold transition-colors ${
                    active
                      ? "bg-accent-50 text-[#182E48] dark:bg-accent-950/50 dark:text-accent-300"
                      : "text-ink-700 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-900"
                  }`}
                >
                  <span>{item.label}</span>
                  <DirectionalArrow dir={content.dir} className="h-4 w-4 opacity-50" />
                </Link>
              );
            })}
          </nav>

          <Link prefetch={false}
            href={contactHref}
            onClick={() => setMobileOpen(false)}
            className="btn btn-primary mt-4 w-full"
          >
            <span>{content.contact.navLabel}</span>
            <DirectionalArrow dir={content.dir} />
          </Link>
        </div>
      )}
    </header>
  );
}
