import type { Metadata } from "next";
import "../globals.css";
import { arContent } from "@/data";
import { LocaleLayout } from "@/components/LocaleLayout";

export const metadata: Metadata = {
  title: arContent.meta.title,
  description: arContent.meta.description,
};

export default function ArabicRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LocaleLayout locale="ar">{children}</LocaleLayout>;
}
