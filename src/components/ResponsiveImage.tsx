import { variantsFor, variantSrc } from "@/data/image-variants";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** What the image occupies on screen, so the browser can pick a width. */
  sizes: string;
  className?: string;
  loading?: "eager" | "lazy";
  /** Above-the-fold images: eager + high priority. */
  priority?: boolean;
};

/**
 * Serves the sized variant that matches the slot, and nothing else.
 *
 * - `<source type="image/avif">` for every current browser.
 * - The `<img>` carries the sized JPEG set, so a browser without AVIF picks a
 *   real variant at the slot width instead of the full-size original. `src`
 *   stays on a sized JPEG too, for the last browsers without srcset.
 *
 * The variants are produced by scripts/generate-images.mjs; an image without
 * variants renders as a plain img of the original.
 */
export function ResponsiveImage({
  src,
  alt,
  width,
  height,
  sizes,
  className = "",
  loading = "lazy",
  priority = false,
}: Props) {
  const widths = variantsFor(src);

  if (widths.length === 0) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? "eager" : loading}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        className={className}
      />
    );
  }

  const srcSet = (format: "avif" | "jpg") =>
    widths.map((w) => `${variantSrc(src, w, format)} ${w}w`).join(", ");

  // Last-resort src for browsers without srcset: the middle width, never the
  // original.
  const fallback = variantSrc(src, widths[Math.min(1, widths.length - 1)], "jpg");

  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        src={fallback}
        srcSet={srcSet("jpg")}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? "eager" : loading}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        className={className}
      />
    </picture>
  );
}
