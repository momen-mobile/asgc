type Props = {
  /** `light` is the navy lockup for a light surface, `inverse` the white one. */
  tone: "light" | "inverse";
  alt: string;
  className?: string;
  /** The widest the lockup is ever drawn, so the browser can pick a file. */
  sizes?: string;
  ariaHidden?: boolean;
};

/**
 * The client lockup as a sized image instead of the 1600px master.
 *
 * The master PNGs are 179 KB and 132 KB, and every page downloaded both of
 * them (one is hidden by the theme class, but the browser still fetches it).
 * The lockup is never drawn wider than 236 CSS px, so the site ships palette
 * PNGs at 160/320/480/720 and lets the browser pick by pixel ratio: 2.4 KB
 * instead of 179 KB at 1x, 4.5 KB instead of 179 KB at 2x.
 *
 * Palette PNG, not AVIF: flat brand colours compress better in an indexed PNG
 * (a 720px AVIF of the same lockup is 30 KB, the PNG8 is 6.8 KB).
 */
export function BrandLockup({
  tone,
  alt,
  className = "",
  sizes = "236px",
  ariaHidden = false,
}: Props) {
  const stem =
    tone === "inverse" ? "/assets/asgc-lockup-inverse" : "/assets/asgc-lockup";
  const srcSet = [160, 320, 480, 720]
    .map((width) => `${stem}-${width}.png ${width}w`)
    .join(", ");

  return (
    <img
      src={`${stem}-480.png`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      aria-hidden={ariaHidden || undefined}
      width={1600}
      height={598}
      decoding="async"
      className={className}
    />
  );
}
