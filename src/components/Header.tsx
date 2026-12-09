"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, PhoneCall, X } from "lucide-react";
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
  const contactHref = content.locale === "en" ? "/en/contact" : "/contact";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href={homeHref}
          className="flex items-center gap-3 text-slate-900 transition-opacity hover:opacity-90 dark:text-white"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0f4c81] to-sky-600 text-white shadow-sm dark:from-sky-500 dark:to-blue-600">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="h-6 w-6"
              aria-hidden="true"
            >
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
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-bold tracking-tight">
              {content.brand.shortName}
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block dark:text-slate-400">
              {content.locale === "ar" ? "للهندسة والحلول التقنية" : "Engineering & Tech"}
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
                    ? "bg-sky-50 text-[#0f4c81] dark:bg-sky-950/60 dark:text-sky-400"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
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
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-500/40 hover:bg-slate-50 hover:text-[#0f4c81] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:bg-slate-800 dark:hover:text-sky-400"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{content.header.switchLangLabel}</span>
          </Link>

          <ThemeToggle label={content.header.switchThemeLabel} />

          <Link
            href={contactHref}
            className="hidden items-center gap-2 rounded-lg bg-[#0f4c81] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0c3d68] sm:inline-flex dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>{content.header.quickContact}</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? content.header.menuCloseLabel : content.header.menuOpenLabel
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-slate-950">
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
                      ? "bg-sky-50 text-[#0f4c81] dark:bg-sky-950/60 dark:text-sky-400"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={contactHref}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f4c81] px-4 py-2.5 text-sm font-semibold text-white dark:bg-sky-500 dark:text-slate-950"
            >
              <PhoneCall className="h-4 w-4" />
              <span>{content.header.quickContact}</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
