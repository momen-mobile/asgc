import React from "react";
import { getSiteContent } from "@/data";
import type { Locale } from "@/types/site";
import { ThemeProvider } from "./ThemeProvider";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { PageTransition } from "./PageTransition";
import { ContactBand } from "./ContactBand";
import { themeInitScript } from "@/lib/theme";

/**
 * The faces that paint above the fold, per locale: the heading weight and the
 * body weight of the subset that is actually used there. Latin-ext, 500 and 600
 * stay lazy; the browser fetches them only when a page needs them.
 *
 * Inter is one variable file for every weight, so English preloads a single
 * file instead of two copies of it.
 */
const aboveFoldFonts: Record<Locale, string[]> = {
  ar: [
    "/fonts/ibm-plex-sans-arabic-700-arabic.woff2",
    "/fonts/ibm-plex-sans-arabic-400-arabic.woff2",
  ],
  en: ["/fonts/inter-latin.woff2"],
};



export function LocaleLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const content = getSiteContent(locale);

  return (
    <html lang={content.locale} dir={content.dir} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {aboveFoldFonts[locale].map((href) => (
          <link
            key={href}
            rel="preload"
            as="font"
            type="font/woff2"
            href={href}
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body className="flex min-h-screen flex-col bg-white text-ink-900 antialiased dark:bg-ink-950 dark:text-ink-50">
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            {content.common.skipToContent}
          </a>
          <Header content={content} />
          <main id="main-content" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <ContactBand content={content} />
          <Footer content={content} />
        </ThemeProvider>
      </body>
    </html>
  );
}
