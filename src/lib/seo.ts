import type { Metadata } from "next";
import { site } from "@/data/site";
import type { Locale } from "@/types/site";

/**
 * Builds the metadata for one page: title, description, canonical, hreflang
 * alternates and the Open Graph / Twitter cards.
 *
 * `path` is the locale-relative path with a trailing slash, and "" for the
 * home page: "/about/", "/services/electrical-works/", "".
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  ogImage,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  ogImage?: string;
}): Metadata {
  const arPath = path === "" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  const enPath = arPath === "/" ? "/en/" : `/en${arPath}`;
  const canonical = `${site.url}${locale === "ar" ? arPath : enPath}`;
  const image = ogImage ?? `/assets/og/asgc-og-${locale}.jpg`;
  const absoluteImage = image.startsWith("http") ? image : `${site.url}${image}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ar: `${site.url}${arPath}`,
        en: `${site.url}${enPath}`,
        "x-default": `${site.url}${arPath}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: locale === "ar" ? "ASGC للمقاولات والتوريدات العامة" : "ASGC Construction & General Supplies",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_SA",
      url: canonical,
      title,
      description,
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImage],
    },
  };
}

/** Trims a description to a hard 160-character budget at a word boundary. */
export function clipDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 40 ? lastSpace : max).replace(/[،,.;:]$/, "")}…`;
}
