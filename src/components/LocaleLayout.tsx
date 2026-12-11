import React from "react";
import { getSiteContent } from "@/data";
import type { Locale } from "@/types/site";
import { ThemeProvider } from "./ThemeProvider";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ContactBand } from "./ContactBand";
import { themeInitScript } from "@/lib/theme";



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
      </head>
      <body className="flex min-h-screen flex-col bg-white text-ink-900 antialiased dark:bg-ink-950 dark:text-ink-50">
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            {content.common.skipToContent}
          </a>
          <Header content={content} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <ContactBand content={content} />
          <Footer content={content} />
        </ThemeProvider>
      </body>
    </html>
  );
}
