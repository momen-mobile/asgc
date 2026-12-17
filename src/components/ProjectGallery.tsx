"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ResponsiveImage } from "./ResponsiveImage";
import type { ProjectMedia } from "@/types/site";

interface GalleryLabels {
  openPhotoLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  photoLabel: string;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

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
  const dialogRef = useRef<HTMLDivElement>(null);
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
        return (current + delta + photos.length) % photos.length;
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
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(dir === "rtl" ? -1 : 1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(dir === "rtl" ? 1 : -1);
        return;
      }
      if (event.key === "Tab") {
        // Keep focus inside the dialog: the page behind it is inert while open.
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(FOCUSABLE)
        ).filter((el) => el.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || !dialog.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
          event.preventDefault();
          first.focus();
        }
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
              aria-haspopup="dialog"
              className="group relative block w-full overflow-hidden rounded-xl border border-ink-200 bg-ink-100 dark:border-ink-800 dark:bg-ink-900"
            >
              <ResponsiveImage
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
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

      {active && openIndex !== null &&
        createPortal(
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${labels.photoLabel} ${openIndex + 1}`}
          className="fixed inset-0 z-[60] flex flex-col bg-ink-950/95 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
            <span className="font-mono text-xs text-ink-300" aria-live="polite">
              <bdi dir="ltr">
                {openIndex + 1} / {photos.length}
              </bdi>
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/25 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>{labels.closeLabel}</span>
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-2 sm:px-16 sm:pb-6">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={labels.previousLabel}
              className="absolute start-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-ink-950/70 text-white transition-colors hover:bg-white/15 sm:start-4"
            >
              {dir === "rtl" ? (
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              ) : (
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <ResponsiveImage
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="(min-width: 1024px) 90vw, 100vw"
              loading="eager"
              className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={() => step(1)}
              aria-label={labels.nextLabel}
              className="absolute end-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-ink-950/70 text-white transition-colors hover:bg-white/15 sm:end-4"
            >
              {dir === "rtl" ? (
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>

          <p className="px-4 pb-4 text-center text-xs text-ink-300 sm:px-6">
            {active.alt}
          </p>
        </div>,
        document.body
      )}
    </>
  );
}
