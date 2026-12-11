"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Poster-first video slot.
 *
 * The poster image ships with the page and the video file is only attached once the
 * browser is idle, so a page with a video stays as light as its photographs. On a
 * metered or slow connection the video is skipped and the poster stands in for it.
 *
 * No project uses this yet: add `video: { src, poster }` to a package in
 * `src/data/projects.ts` once the clip is in `public/assets/projects/<slug>/`.
 */
export function ProjectVideo({
  src,
  poster,
  caption,
}: {
  src: string;
  poster: string;
  caption?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [attached, setAttached] = useState(false);

  useEffect(() => {
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;

    if (connection?.saveData) return;
    if (connection?.effectiveType && /(^|-)2g$/.test(connection.effectiveType)) {
      return;
    }

    const attach = () => {
      const element = videoRef.current;
      if (!element || element.src) return;
      element.src = src;
      element.load();
      setAttached(true);
    };

    let timeout: number | undefined;
    let idleHandle: number | undefined;
    const withIdleCallback = window as Window & {
      requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (withIdleCallback.requestIdleCallback) {
      idleHandle = withIdleCallback.requestIdleCallback(attach, { timeout: 3000 });
    } else {
      timeout = window.setTimeout(attach, 1200);
    }

    return () => {
      if (timeout) window.clearTimeout(timeout);
      if (idleHandle && withIdleCallback.cancelIdleCallback) {
        withIdleCallback.cancelIdleCallback(idleHandle);
      }
    };
  }, [src]);

  return (
    <figure className="mt-10">
      <div className="overflow-hidden rounded-2xl border border-ink-200 bg-ink-950 dark:border-ink-800">
        <video
          ref={videoRef}
          poster={poster}
          controls={attached}
          playsInline
          preload="none"
          className="h-auto w-full"
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs text-ink-500 dark:text-ink-400">{caption}</figcaption>
      )}
    </figure>
  );
}
