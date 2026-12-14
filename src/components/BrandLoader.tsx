/**
 * The site's one loading state, built from the logo: the A mark with a gold
 * light sweeping across it. The mark is the same artwork used for the tab icon
 * and the home-screen icons, so the wait looks like the brand and nothing else.
 *
 * Both renderings ship and CSS picks one, the same way the header does it, so
 * the loader works before any theme script has run.
 */
export function BrandLoader({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`brand-loader ${className}`}
      role="status"
      aria-live="polite"
    >
      <span className="brand-loader__mark">
        <img
          src="/assets/asgc-mark.png"
          alt=""
          width={737}
          height={443}
          className="brand-loader__base dark:hidden"
        />
        <img
          src="/assets/asgc-mark-inverse.png"
          alt=""
          width={737}
          height={443}
          className="brand-loader__base hidden dark:block"
        />
        <span className="brand-loader__sweep dark:hidden" aria-hidden="true" />
        <span className="brand-loader__sweep brand-loader__sweep--inverse hidden dark:block" aria-hidden="true" />
      </span>
      <span className="sr-only">{label}</span>
    </div>
  );
}
