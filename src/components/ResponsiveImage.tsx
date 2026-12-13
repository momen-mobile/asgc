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
 * Serves a WebP variant that matches the slot, and keeps the original JPEG as
 * the fallback for browsers without WebP. The variants are produced by
 * scripts/generate-images.mjs; an image without variants renders as a plain img.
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

  const img = (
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

  if (widths.length === 0) return img;

  return (
    <picture className="contents">
      <source
        type="image/webp"
        srcSet={widths.map((w) => `${variantSrc(src, w)} ${w}w`).join(", ")}
        sizes={sizes}
      />
      {img}
    </picture>
  );
}
