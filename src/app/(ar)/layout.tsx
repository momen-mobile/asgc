import type { Metadata, Viewport } from "next";
import "../globals.css";
import { arContent } from "@/data";
import { site } from "@/data/site";
import { LocaleLayout } from "@/components/LocaleLayout";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: arContent.meta.title,
  description: arContent.meta.description,
  applicationName: "ASGC",
  manifest: "/manifest.webmanifest",
  appleWebApp: { title: "ASGC", capable: true },
  authors: [{ name: arContent.brand.name }],
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0C1A2A" },
  ],
};

export default function ArabicRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LocaleLayout locale="ar">{children}</LocaleLayout>;
}
