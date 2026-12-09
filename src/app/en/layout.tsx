import type { Metadata } from "next";
import "../globals.css";
import { enContent } from "@/data";
import { LocaleLayout } from "@/components/LocaleLayout";

export const metadata: Metadata = {
  title: enContent.meta.title,
  description: enContent.meta.description,
};

export default function EnglishRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LocaleLayout locale="en">{children}</LocaleLayout>;
}
