import type { Metadata } from "next";
import { HomePageView } from "@/components/Pages";
import { arContent } from "@/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "ar",
  path: "",
  title: arContent.pageMeta.home.title,
  description: arContent.pageMeta.home.description,
});

export default function ArabicHomePage() {
  return <HomePageView locale="ar" />;
}
