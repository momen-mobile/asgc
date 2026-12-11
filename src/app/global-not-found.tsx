import type { Metadata } from "next";
import "./globals.css";
import { arContent, enContent } from "@/data";
import { themeInitScript } from "@/lib/theme";
import { NotFoundView } from "@/components/NotFoundView";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | ASGC",
  description: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
  robots: { index: false, follow: false },
};

/** Every route the static export emits, both locales, with trailing slashes. */
function knownRoutes(): string[] {
  const routes = ["/", "/en/", "/contact/", "/en/contact/"];

  for (const content of [arContent, enContent]) {
    const base = content.locale === "en" ? "/en" : "";
    routes.push(`${base}/about/`, `${base}/services/`, `${base}/projects/`, `${base}/profile/`);
    for (const service of content.services.items) {
      routes.push(`${base}/services/${service.slug}/`);
    }
    for (const project of content.projects.items) {
      routes.push(`${base}/projects/${project.slug}/`);
    }
  }

  return routes;
}

export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-white text-ink-900 antialiased dark:bg-ink-950 dark:text-ink-50">
        <NotFoundView ar={arContent.notFound} en={enContent.notFound} routes={knownRoutes()} />
      </body>
    </html>
  );
}
