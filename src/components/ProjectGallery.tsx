"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectMedia } from "@/types/site";

interface GalleryLabels {
  openPhotoLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  photoLabel: string;
}

export function ProjectGallery({
  photos,
  labels,
  dir,
}: {
  photos: ProjectMedia[];
  labels: GalleryLabels;
  dir: "rtl" | "ltr";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpenIndex(null);
    lastFocused.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((current) => {
        if (current === null) return current;
        const next = (current + delta + photos.length) % photos.length;
        return next;
      });
    },
    [photos.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(dir === "rtl" ? -1 : 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(dir === "rtl" ? 1 : -1);
      }
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex, close, step, dir]);

  const active = openIndex === null ? null : photos[openIndex];

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {photos.map((photo, index) => (
          <figure key={photo.src} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={(event) => {
                lastFocused.current = event.currentTarget;
                setOpenIndex(index);
              }}
              aria-label={`${labels.openPhotoLabel}: ${photo.alt}`}
              className="group relative block w-full overflow-hidden rounded-xl border border-ink-200 bg-ink-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 dark:border-ink-800 dark:bg-ink-900"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </button>
            {photo.caption && (
              <figcaption className="mt-2 text-xs leading-relaxed text-ink-500 dark:text-ink-400">
                {photo.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {active && openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${labels.photoLabel} ${openIndex + 1}`}
          className="fixed inset-0 z-[60] flex flex-col bg-ink-950/95 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
            <span className="font-mono text-xs text-ink-300">
              <bdi dir="ltr">
                {openIndex + 1} / {photos.length}
              </bdi>
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/20 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>{labels.closeLabel}</span>
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-2 sm:px-6 sm:pb-6">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={labels.previousLabel}
              className="absolute start-1 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-ink-950/60 p-2.5 text-white transition-colors hover:bg-white/10 sm:start-4"
            >
              {dir === "rtl" ? (
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              ) : (
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <img
              src={active.src}
              alt={active.alt}
              className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={() => step(1)}
              aria-label={labels.nextLabel}
              className="absolute end-1 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-ink-950/60 p-2.5 text-white transition-colors hover:bg-white/10 sm:end-4"
            >
              {dir === "rtl" ? (
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>

          <p className="px-4 pb-4 text-center text-xs text-ink-300 sm:px-6">{active.alt}</p>
        </div>
      )}
    </>
  );
}
