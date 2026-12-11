"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeProvider";
import type { SiteContent } from "@/types/site";

function getSwitchedLocaleHref(pathname: string, currentLocale: "ar" | "en"): string {
  const normalized = pathname.endsWith("/") && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname;

  if (currentLocale === "ar") {
    return normalized === "/" ? "/en" : `/en${normalized}`;
  } else {
    if (normalized === "/en" || normalized === "") return "/";
    const stripped = normalized.replace(/^\/en/, "");
    return stripped === "" ? "/" : stripped;
  }
}

function isLinkActive(pathname: string, href: string): boolean {
  const normPath = pathname.endsWith("/") && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  const normHref = href.endsWith("/") && href.length > 1 ? href.slice(0, -1) : href;

  if (normHref === "/" || normHref === "/en") {
    return normPath === normHref;
  }
  return normPath === normHref || normPath.startsWith(`${normHref}/`);
}

export function Header({ content }: { content: SiteContent }) {
  const pathname = usePathname() || (content.locale === "en" ? "/en" : "/");
  const [mobileOpen, setMobileOpen] = useState(false);

  const switchHref = getSwitchedLocaleHref(pathname, content.locale);
  const homeHref = content.locale === "en" ? "/en" : "/";

  return (
    <header className="sticky top-0 z-50 border-b border-ink-200/80 bg-white/85 backdrop-blur-md transition-colors dark:border-ink-800/80 dark:bg-ink-950/85">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href={homeHref}
          className="flex items-center gap-3 text-ink-900 transition-opacity hover:opacity-90 dark:text-white"
        >
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-xs ring-1 ring-ink-200 dark:bg-ink-900 dark:ring-ink-800">
            <img
              src="/assets/asgc-mark.png"
              alt={content.brand.shortName}
              width={40}
              height={40}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-bold tracking-tight">
              {content.brand.shortName}
            </span>
            <span className="hidden text-[11px] font-medium text-ink-500 sm:block dark:text-ink-400">
              {content.locale === "ar" ? "للمقاولات والتوريدات العامة" : "Construction & Supplies"}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {content.header.nav.map((item) => {
            const active = isLinkActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-accent-50 text-[#182E48] dark:bg-accent-950/60 dark:text-accent-400"
                    : "text-ink-600 hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-ink-900 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link
            href={switchHref}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-ink-200 bg-white px-3 text-xs font-semibold text-ink-700 transition-colors hover:border-accent-500/40 hover:bg-ink-50 hover:text-[#182E48] dark:border-ink-800 dark:bg-ink-900 dark:text-ink-200 dark:hover:border-accent-400/40 dark:hover:bg-ink-800 dark:hover:text-accent-400"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{content.header.switchLangLabel}</span>
          </Link>

          <ThemeToggle label={content.header.switchThemeLabel} />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? content.header.menuCloseLabel : content.header.menuOpenLabel
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-700 lg:hidden dark:border-ink-800 dark:bg-ink-900 dark:text-ink-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-ink-200 bg-white px-4 py-4 lg:hidden dark:border-ink-800 dark:bg-ink-950">
          <nav className="flex flex-col gap-1">
            {content.header.nav.map((item) => {
              const active = isLinkActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-accent-50 text-[#182E48] dark:bg-accent-950/60 dark:text-accent-400"
                      : "text-ink-700 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
