import type { MetadataRoute } from "next";
import { arContent, enContent } from "@/data";
import { site } from "@/data/site";
import type { SiteContent } from "@/types/site";

export const dynamic = "force-static";

type Entry = { path: string; priority: number; changeFrequency: "weekly" | "monthly" };

function entriesFor(content: SiteContent): Entry[] {
  const base = content.locale === "en" ? "/en" : "";
  const entries: Entry[] = [
    { path: `${base}/`, priority: 1, changeFrequency: "weekly" },
    { path: `${base}/services/`, priority: 0.9, changeFrequency: "monthly" },
    { path: `${base}/projects/`, priority: 0.9, changeFrequency: "monthly" },
    { path: `${base}/about/`, priority: 0.8, changeFrequency: "monthly" },
    { path: `${base}/contact/`, priority: 0.8, changeFrequency: "monthly" },
    { path: `${base}/profile/`, priority: 0.7, changeFrequency: "monthly" },
  ];

  for (const service of content.services.items) {
    entries.push({
      path: `${base}/services/${service.slug}/`,
      priority: 0.7,
      changeFrequency: "monthly",
    });
  }

  for (const project of content.projects.items) {
    entries.push({
      path: `${base}/projects/${project.slug}/`,
      priority: 0.7,
      changeFrequency: "monthly",
    });
  }

  return entries;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return entriesFor(arContent).map((entry) => {
    const arPath = entry.path;
    const enPath = entry.path === "/" ? "/en/" : `/en${entry.path}`;

    return {
      url: `${site.url}${arPath}`,
      lastModified,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      alternates: {
        languages: {
          ar: `${site.url}${arPath}`,
          en: `${site.url}${enPath}`,
        },
      },
    };
  }).concat(
    entriesFor(enContent).map((entry) => {
      const enPath = entry.path;
      const arPath = entry.path === "/en/" ? "/" : entry.path.replace(/^\/en/, "");
      return {
        url: `${site.url}${enPath}`,
        lastModified,
        changeFrequency: entry.changeFrequency,
        priority: entry.priority * 0.9,
        alternates: {
          languages: {
            ar: `${site.url}${arPath}`,
            en: `${site.url}${enPath}`,
          },
        },
      };
    })
  );
}
