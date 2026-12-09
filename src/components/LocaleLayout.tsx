import React from "react";
import { getSiteContent } from "@/data";
import type { Locale } from "@/types/site";
import { ThemeProvider } from "./ThemeProvider";
import { Header } from "./Header";
import { Footer } from "./Footer";

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('asgc-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export function LocaleLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const content = getSiteContent(locale);

  return (
    <html
      lang={content.locale}
      dir={content.dir}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-50">
        <ThemeProvider>
          <Header content={content} />
          <main className="flex-1">{children}</main>
          <Footer content={content} />
        </ThemeProvider>
      </body>
    </html>
  );
}
