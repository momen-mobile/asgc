import type { Metadata } from "next";
import { ContactPageView } from "@/components/Pages";
import { enContent } from "@/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "contact/",
  title: enContent.pageMeta.contact.title,
  description: enContent.pageMeta.contact.description,
});

export default function EnglishContactPage() {
  return <ContactPageView locale="en" />;
}
