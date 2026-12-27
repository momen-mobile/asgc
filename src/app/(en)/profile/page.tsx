import type { Metadata } from "next";
import { ProfilePageView } from "@/components/Pages";
import { enContent } from "@/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "profile/",
  title: enContent.pageMeta.profile.title,
  description: enContent.pageMeta.profile.description,
});

export default function EnglishProfilePage() {
  return <ProfilePageView locale="en" />;
}
