import type { Metadata } from "next";
import { AboutPageView } from "@/components/Pages";
import { enContent } from "@/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "about/",
  title: enContent.pageMeta.about.title,
  description: enContent.pageMeta.about.description,
});

export default function EnglishAboutPage() {
  return <AboutPageView locale="en" />;
}
