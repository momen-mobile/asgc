import type { Metadata, Viewport } from "next";
import "../globals.css";
import { enContent } from "@/data";
import { site } from "@/data/site";
import { LocaleLayout } from "@/components/LocaleLayout";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: enContent.meta.title,
  description: enContent.meta.description,
  applicationName: "ASGC",
  manifest: "/manifest.webmanifest",
  appleWebApp: { title: "ASGC", capable: true },
  authors: [{ name: enContent.brand.name }],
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

export default function EnglishRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LocaleLayout locale="en">{children}</LocaleLayout>;
}
