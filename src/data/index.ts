import { arContent } from "./ar";
import { enContent } from "./en";
import type { Locale, SiteContent } from "@/types/site";

export function getSiteContent(locale: Locale): SiteContent {
  return locale === "en" ? enContent : arContent;
}

export { arContent, enContent };
