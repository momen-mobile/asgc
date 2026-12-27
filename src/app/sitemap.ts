import type { MetadataRoute } from "next";
import { arContent, enContent } from "@/data";
import { fileDates, newestContentDate } from "@/data/lastmod";
import { site } from "@/data/site";
import { localePrefix } from "@/lib/locale";
import type { Locale, SiteContent } from "@/types/site";

export const dynamic = "force-static";

type Kind =
  | "home"
  | "services"
  | "service"
  | "projects"
  | "project"
  | "about"
  | "contact"
  | "profile";

type Entry = {
  path: string;
  kind: Kind;
  priority: number;
  changeFrequency: "weekly" | "monthly";
};

/**
 * The files whose last change changes this kind of page.
 *
 * `src/data/ar.ts` and `src/data/en.ts` are not listed even though they hold
 * most of the copy: one edit there would move all 38 URLs at once, which is the
 * "every page changed on every deploy" problem this replaces. A route moves
 * when its own page file, or the component that renders it, moves.
 */
function filesFor(kind: Kind, locale: Locale): string[] {
  const page = locale === "en" ? "src/app/(en)" : "src/app/(ar)/ar";

  switch (kind) {
    case "home":
      return [`${page}/page.tsx`, "src/components/HomeSections.tsx"];
    case "services":
      return [`${page}/services/page.tsx`, "src/components/HomeSections.tsx", "src/components/Pages.tsx"];
    case "service":
      return [`${page}/services/[slug]/page.tsx`, "src/components/Pages.tsx"];
    case "projects":
      return [`${page}/projects/page.tsx`, "src/components/Projects.tsx", "src/data/projects.ts"];
    case "project":
      return [
        `${page}/projects/[slug]/page.tsx`,
        "src/components/Projects.tsx",
        "src/components/ProjectGallery.tsx",
        "src/data/projects.ts",
      ];
    case "about":
      return [`${page}/about/page.tsx`, "src/components/Pages.tsx"];
    case "contact":
      return [`${page}/contact/page.tsx`, "src/components/Pages.tsx", "src/components/ContactForm.tsx"];
    case "profile":
      return [`${page}/profile/page.tsx`, "src/components/Pages.tsx"];
  }
}

/** Latest commit date among the files that build one page. */
function lastModifiedFor(kind: Kind, locale: Locale): Date {
  let newest = "";
  for (const file of filesFor(kind, locale)) {
    const date = fileDates[file];
    if (date && date > newest) newest = date;
  }
  return new Date(`${newest || newestContentDate}T00:00:00Z`);
}

function entriesFor(content: SiteContent): Entry[] {
  const base = localePrefix(content.locale);
  const entries: Entry[] = [
    { path: `${base}/`, kind: "home", priority: 1, changeFrequency: "weekly" },
    { path: `${base}/services/`, kind: "services", priority: 0.9, changeFrequency: "monthly" },
    { path: `${base}/projects/`, kind: "projects", priority: 0.9, changeFrequency: "monthly" },
    { path: `${base}/about/`, kind: "about", priority: 0.8, changeFrequency: "monthly" },
    { path: `${base}/contact/`, kind: "contact", priority: 0.8, changeFrequency: "monthly" },
    { path: `${base}/profile/`, kind: "profile", priority: 0.7, changeFrequency: "monthly" },
  ];

  for (const service of content.services.items) {
    entries.push({
      path: `${base}/services/${service.slug}/`,
      kind: "service",
      priority: 0.7,
      changeFrequency: "monthly",
    });
  }

  for (const project of content.projects.items) {
    entries.push({
      path: `${base}/projects/${project.slug}/`,
      kind: "project",
      priority: 0.7,
      changeFrequency: "monthly",
    });
  }

  return entries;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const toUrl = (path: string) => `${site.url}${path}`;
  const arabicOf = (enPath: string) => (enPath === "/" ? "/ar/" : `/ar${enPath}`);
  const englishOf = (arPath: string) => (arPath === "/ar/" ? "/" : arPath.replace(/^\/ar/, ""));

  const english = entriesFor(enContent).map((entry) => {
    const enPath = entry.path;
    const arPath = arabicOf(enPath);

    return {
      url: toUrl(enPath),
      lastModified: lastModifiedFor(entry.kind, "en"),
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      alternates: {
        languages: {
          ar: toUrl(arPath),
          en: toUrl(enPath),
          "x-default": toUrl(enPath),
        },
      },
    };
  });

  const arabic = entriesFor(arContent).map((entry) => {
    const arPath = entry.path;
    const enPath = englishOf(arPath);

    return {
      url: toUrl(arPath),
      lastModified: lastModifiedFor(entry.kind, "ar"),
      changeFrequency: entry.changeFrequency,
      priority: entry.priority * 0.9,
      alternates: {
        languages: {
          ar: toUrl(arPath),
          en: toUrl(enPath),
          "x-default": toUrl(enPath),
        },
      },
    };
  });

  return [...english, ...arabic];
}
