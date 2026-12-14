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

  // Sticky from tablet up. On a phone the bar is two rows tall, so it scrolls
  // away with the page instead of eating the viewport.
  return (
    <header className="relative z-50 border-b border-ink-200/80 bg-white/90 backdrop-blur-md sm:sticky sm:top-0 dark:border-ink-800/80 dark:bg-ink-950/90">
      {/* Three columns: brand at the start edge, controls at the end edge, and
          the nav in the middle column so it centres in the space between them
          rather than stacking up against the lockup. Grid flows with the
          writing direction, so Arabic mirrors on its own. */}
      <div className="container-page grid grid-cols-[minmax(0,auto)_minmax(0,1fr)_auto] items-center gap-x-3 py-2.5 sm:py-3 lg:grid-cols-[1fr_auto_1fr]">
        <Link prefetch={false}
          href={homeHref}
          className="flex shrink-0 items-center rounded-lg"
        >
          {/* The supplied lockup is one piece: mark, wordmark, gold rule and the
              second line. Scaled as a whole and never re-typeset. Two files, one
              visible: navy on the white header, white and gold on the dark one. */}
          <img
            src="/assets/asgc-lockup.png"
            alt={content.brand.name}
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

        <nav aria-label={content.locale === "ar" ? "التنقل الرئيسي" : "Main navigation"} className="hidden items-center justify-center gap-1 md:flex lg:justify-self-center">
          {content.header.nav.map((item) => {
            const active = isLinkActive(pathname, item.href);
            return (
              <Link prefetch={false}
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-2 py-2 text-sm font-semibold transition-colors xl:px-3 ${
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

        <div className="header-controls flex items-center justify-self-end gap-1.5 sm:gap-2">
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
            className="icon-btn h-9 w-9 gap-1.5 px-0 text-xs font-bold sm:h-10 sm:w-auto sm:px-2.5"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{content.header.switchLangLabel}</span>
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
            className="icon-btn h-9 w-9 sm:h-10 sm:w-10 md:hidden"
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
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-9rem)] overflow-y-auto border-t border-ink-200 bg-white px-4 pb-6 pt-3 shadow-xl md:hidden dark:border-ink-800 dark:bg-ink-950"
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
