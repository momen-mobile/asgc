import type { Metadata } from "next";
import "./globals.css";
import { arContent, enContent } from "@/data";
import { NotFoundView } from "@/components/NotFoundView";
import { NotFoundTitle } from "@/components/NotFoundTitle";
import { localePrefix } from "@/lib/locale";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | ASGC",
  description: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
  robots: { index: false, follow: false },
};

/** Every route the static export emits, both locales, with trailing slashes. */
function knownRoutes(): string[] {
  const routes = ["/", "/ar/", "/contact/", "/ar/contact/"];

  for (const content of [arContent, enContent]) {
    const base = localePrefix(content.locale);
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
  const routes = knownRoutes();

  // Runs in <head>, before the first paint: picks the language for the URL that
  // was requested, applies the stored theme, and normalises a capitalised path
  // (/About/ -> /about/) that a static host cannot redirect on its own.
  const bootScript = `
(function () {
  try {
    var path = location.pathname;
    var lower = path.toLowerCase();
    var known = ${JSON.stringify(routes)};

    if (lower !== path) {
      var withSlash = lower.charAt(lower.length - 1) === "/" ? lower : lower + "/";
      var target = known.indexOf(withSlash) > -1 ? withSlash : known.indexOf(lower) > -1 ? lower : null;
      if (target) {
        location.replace(target + location.search + location.hash);
        return;
      }
    }

    var isEnglish = !(lower === "/ar" || lower.indexOf("/ar/") === 0);
    var root = document.documentElement;
    root.lang = isEnglish ? "en" : "ar";
    root.dir = isEnglish ? "ltr" : "rtl";
    root.setAttribute("data-locale", isEnglish ? "en" : "ar");
    // The static <title> below is Arabic; this replaces it for English. Set
    // after the parser has passed the title element, or it overwrites us.
    var setTitle = function () {
      document.title = isEnglish
        ? "Page not found | ASGC"
        : "الصفحة غير موجودة | ASGC";
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", setTitle);
    }
    setTitle();

    var stored = localStorage.getItem("asgc-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.classList.toggle("dark", stored === "dark" || (!stored && prefersDark));
  } catch (e) {}
})();
`;

  return (
    <html lang="ar" dir="rtl" data-locale="ar" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="bg-white text-ink-900 antialiased dark:bg-ink-950 dark:text-ink-50">
        <NotFoundTitle />
        <NotFoundView
          ar={arContent.notFound}
          en={enContent.notFound}
          arNav={arContent.header.nav}
          enNav={enContent.header.nav}
          arContactLabel={arContent.contact.navLabel}
          enContactLabel={enContent.contact.navLabel}
        />
      </body>
    </html>
  );
}
