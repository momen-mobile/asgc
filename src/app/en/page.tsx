import type { Metadata } from "next";
import { HomePageView } from "@/components/Pages";
import { enContent } from "@/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "",
  title: enContent.pageMeta.home.title,
  description: enContent.pageMeta.home.description,
});

export default function EnglishHomePage() {
  return <HomePageView locale="en" />;
}
