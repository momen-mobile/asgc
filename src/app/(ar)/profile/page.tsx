import type { Metadata } from "next";
import { ProfilePageView } from "@/components/Pages";
import { arContent } from "@/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "ar",
  path: "profile/",
  title: arContent.pageMeta.profile.title,
  description: arContent.pageMeta.profile.description,
});

export default function ArabicProfilePage() {
  return <ProfilePageView locale="ar" />;
}
