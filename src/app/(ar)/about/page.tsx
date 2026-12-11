import type { Metadata } from "next";
import { AboutPageView } from "@/components/Pages";
import { arContent } from "@/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "ar",
  path: "about/",
  title: arContent.pageMeta.about.title,
  description: arContent.pageMeta.about.description,
});

export default function ArabicAboutPage() {
  return <AboutPageView locale="ar" />;
}
