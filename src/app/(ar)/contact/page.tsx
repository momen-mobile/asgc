import type { Metadata } from "next";
import { ContactPageView } from "@/components/Pages";
import { arContent } from "@/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "ar",
  path: "contact/",
  title: arContent.pageMeta.contact.title,
  description: arContent.pageMeta.contact.description,
});

export default function ArabicContactPage() {
  return <ContactPageView locale="ar" />;
}
