import type { Metadata } from "next";
import { ServicesPageView } from "@/components/Pages";
import { enContent } from "@/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "services/",
  title: enContent.pageMeta.services.title,
  description: enContent.pageMeta.services.description,
});

export default function EnglishServicesPage() {
  return <ServicesPageView locale="en" />;
}
