"use client";

import { usePathname } from "next/navigation";

/**
 * Replays a short fade-and-rise on the page body when the route changes, so a
 * navigation settles in instead of cutting. The layout itself stays mounted,
 * only this wrapper is keyed, so the header and footer do not re-animate.
 * The animation is disabled under prefers-reduced-motion by the global rule.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
