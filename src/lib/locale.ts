import type { Locale } from "@/types/site";

/**
 * Where each locale lives. English is the default, at the root; Arabic sits
 * under /ar. Everything that builds a link goes through these helpers so the
 * two stay in step.
 */

/** The URL prefix a locale is served under: "" for English, "/ar" for Arabic. */
export const localePrefix = (locale: Locale): string =>
  locale === "ar" ? "/ar" : "";

/** The home page of a locale, with its trailing slash. */
export const localeHome = (locale: Locale): string =>
  locale === "ar" ? "/ar/" : "/";

/** Which locale a request path belongs to. */
export const localeFromPath = (pathname: string): Locale =>
  pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";

/**
 * A path as the URL one locale serves it on.
 *
 * Paths in the content files are written without a locale ("/contact/"), so
 * this only ever adds the prefix. Anything that is not a site path (an external
 * URL, a mailto, an asset) is returned untouched.
 */
export function localeHref(locale: Locale, path: string): string {
  if (!path.startsWith("/") || path.startsWith("//") || path.startsWith("/assets")) {
    return path;
  }
  if (locale === "en") return path;
  return path === "/" ? "/ar/" : `/ar${path}`;
}

/**
 * The same page in the other language, for the header's language switch.
 * `/contact/` -> `/ar/contact/`, `/ar/contact/` -> `/contact/`, and the two
 * home pages map to each other.
 */
export function switchedLocaleHref(pathname: string, locale: Locale): string {
  const bare = pathname === "/ar" ? "/" : pathname.replace(/^\/ar(?=\/)/, "");

  if (locale === "ar") {
    // Arabic is showing: the other language is English, at the bare path.
    return bare === "" ? "/" : bare;
  }

  // English is showing: the other language is Arabic, under /ar.
  return bare === "/" || bare === "" ? "/ar/" : `/ar${bare}`;
}
