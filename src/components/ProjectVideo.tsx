"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { ProjectItem } from "@/types/site";

type VideoContent = NonNullable<ProjectItem["videos"]>[number];

/**
 * Poster-first video slot.
 *
 * The poster ships with the page; the file itself is only fetched once the
 * player is within a screen of the viewport, so a page carrying a clip stays as
 * light as its photographs. The box takes its ratio from the file's own
 * dimensions, so nothing on the page moves when the poster or the video
 * arrives. On a metered or 2G connection the poster stands in until the visitor
 * asks for the clip.
 *
 * The play control is our own button over the poster, so it is reachable by
 * keyboard and named for a screen reader before any video data exists. Native
 * controls take over once playback starts.
 */
export function ProjectVideo({ video }: { video: VideoContent }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const descriptionId = useId();

  const attach = useCallback(() => {
    const element = videoRef.current;
    if (!element || element.dataset.attached === "true") return;
    element.dataset.attached = "true";
    element.src = video.src;
    element.preload = "metadata";
    element.load();
  }, [video.src]);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;

    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;

    // Saved data or a 2G connection: keep the poster until the visitor asks.
    if (connection?.saveData) return;
    if (
      connection?.effectiveType &&
      /(^|-)2g$/.test(connection.effectiveType)
    ) {
      return;
    }

    const withIdle = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        options?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    let idleHandle: number | undefined;
    let timeout: number | undefined;
    let cancelled = false;

    const attachWhenIdle = () => {
      if (cancelled) return;
      if (withIdle.requestIdleCallback) {
        idleHandle = withIdle.requestIdleCallback(attach, { timeout: 2000 });
      } else {
        timeout = window.setTimeout(attach, 800);
      }
    };

    const cleanup = () => {
      cancelled = true;
      if (idleHandle !== undefined) withIdle.cancelIdleCallback?.(idleHandle);
      if (timeout !== undefined) window.clearTimeout(timeout);
    };

    if (typeof IntersectionObserver === "undefined") {
      attachWhenIdle();
      return cleanup;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        attachWhenIdle();
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cleanup();
    };
  }, [attach]);

  const play = useCallback(() => {
    const element = videoRef.current;
    if (!element) return;
    attach();
    setStarted(true);
    const attempt = element.play();
    if (attempt && typeof attempt.catch === "function") {
      // A blocked play leaves the native controls in place; nothing to recover.
      attempt.catch(() => {});
    }
  }, [attach]);

  // Once the native controls are in the DOM, hand the keyboard over to them.
  useEffect(() => {
    if (started) videoRef.current?.focus({ preventScroll: true });
  }, [started]);

  return (
    <figure className="mb-10 sm:mb-12 lg:mb-14">
      <div className="grid gap-6 sm:gap-8 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:items-center md:gap-8 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-12">
        <div className="mx-auto w-full max-w-[340px] md:mx-0 md:max-w-none">
          <div className="relative overflow-hidden rounded-2xl border border-ink-200 bg-ink-950 dark:border-ink-800">
            <video
              ref={videoRef}
              poster={video.poster}
              width={video.width}
              height={video.height}
              preload="none"
              playsInline
              controls={started}
              aria-label={video.title}
              aria-describedby={descriptionId}
              className="block h-auto w-full"
            />
            {!started && (
              <button
                type="button"
                onClick={play}
                className="group absolute inset-0 flex items-center justify-center bg-gradient-to-b from-ink-950/25 via-ink-950/10 to-ink-950/45 transition-colors hover:from-ink-950/40 hover:to-ink-950/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
              >
                <span className="sr-only">{video.playLabel}</span>
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#182E48] shadow-lg transition-transform duration-200 group-hover:scale-105">
                  <Play
                    className="ms-0.5 h-6 w-6"
                    fill="currentColor"
                    aria-hidden="true"
                  />
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="min-w-0">
          <h2 className="heading-section text-ink-900 dark:text-white">
            {video.title}
          </h2>
          <p id={descriptionId} className="prose-body mt-3 max-w-2xl">
            {video.description}
          </p>

          {video.facts.length > 0 && (
            <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {video.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="border-t border-ink-200 pt-2 dark:border-ink-800"
                >
                  <dt className="text-[0.7rem] font-bold uppercase tracking-wide text-ink-500 dark:text-ink-400">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink-800 dark:text-ink-200">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <figcaption className="mt-3 text-xs leading-relaxed text-ink-500 dark:text-ink-400">
        {video.caption}
      </figcaption>
    </figure>
  );
}
