"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Fades a block in once, on first scroll into view.
 *
 * The server renders every block fully visible and the fade is applied only
 * after the page has hydrated, so the content still reads with JavaScript off
 * or while the script is loading. Only blocks that start below the fold are
 * hidden, so nothing on screen can flash out and back in.
 */
export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Reduced motion, or a browser without IntersectionObserver: stay visible.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    // Already on screen or just under it: show it, no fade.
    if (el.getBoundingClientRect().top < window.innerHeight + 80) return;

    setHidden(true);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHidden(false);
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "120px 0px 80px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cappedDelay = Math.min(delay, 120);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${cappedDelay}ms` }}
      className={`transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hidden ? "translate-y-3 opacity-0" : "translate-y-0 opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}
