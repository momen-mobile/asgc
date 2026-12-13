import type { Metadata } from "next";
import { ServicesPageView } from "@/components/Pages";
import { arContent } from "@/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "ar",
  path: "services/",
  title: arContent.pageMeta.services.title,
  description: arContent.pageMeta.services.description,
});

export default function ArabicServicesPage() {
  return <ServicesPageView locale="ar" />;
}
