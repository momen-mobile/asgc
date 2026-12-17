"use client";

import { useEffect } from "react";

/**
 * A project page's "back to projects" link carries the card's id as the hash,
 * so the index reopens on the card the visitor came from instead of at the top
 * of a seven-card list.
 */
export function ProjectsAnchorScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (!id) return;

    let cancelled = false;
    const scroll = () => {
      if (cancelled) return;
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: "center" });
    };

    // Once after hydration, and again once the photographs have settled so a
    // late-loading image cannot push the card out from under the viewport.
    const first = window.setTimeout(scroll, 60);
    const second = window.setTimeout(scroll, 500);
    window.addEventListener("load", scroll);

    return () => {
      cancelled = true;
      window.clearTimeout(first);
      window.clearTimeout(second);
      window.removeEventListener("load", scroll);
    };
  }, []);

  return null;
}
