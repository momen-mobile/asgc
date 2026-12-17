"use client";

import { useEffect } from "react";

/**
 * The static export ships one 404.html whose <title> is Arabic, and the head
 * script that picks the language runs before hydration, so the framework's own
 * title lands on top of it afterwards. Set it again once the page is live.
 */
export function NotFoundTitle() {
  useEffect(() => {
    const apply = () => {
      document.title =
        document.documentElement.lang === "en"
          ? "Page not found | ASGC"
          : "الصفحة غير موجودة | ASGC";
    };
    apply();
    const timer = window.setTimeout(apply, 400);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
