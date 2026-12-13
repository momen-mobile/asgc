import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/** Arrow that points "forward" for the current direction. */
export function DirectionalArrow({
  dir,
  className = "h-4 w-4",
}: {
  dir: "rtl" | "ltr";
  className?: string;
}) {
  return dir === "rtl" ? (
    <ArrowLeft className={className} aria-hidden="true" />
  ) : (
    <ArrowRight className={className} aria-hidden="true" />
  );
}

/** Arrow that points "back" for the current direction. */
export function BackArrow({ dir }: { dir: "rtl" | "ltr" }) {
  return dir === "rtl" ? (
    <ArrowRight className="h-4 w-4" aria-hidden="true" />
  ) : (
    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
  );
}

/** Standard section intro: eyebrow, title, optional subtitle and a link. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: { label: string; href: string; dir: "rtl" | "ltr" };
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col justify-between gap-5 lg:flex-row lg:items-end ${className}`}
    >
      <div className="max-w-2xl">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="heading-section mt-3 text-ink-900 dark:text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-ink-600 dark:text-ink-300">{subtitle}</p>
        )}
      </div>
      {action && (
        <Link href={action.href} className="link-arrow shrink-0">
          <span>{action.label}</span>
          <DirectionalArrow dir={action.dir} />
        </Link>
      )}
    </div>
  );
}

/** Page header used by every inner page. */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-950">
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="container-page relative py-12 sm:py-16 lg:py-20">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="heading-page mt-4 max-w-3xl text-ink-900 dark:text-white">
          {title}
        </h1>
        <p className="lede mt-4 max-w-2xl text-ink-600 dark:text-ink-300">
          {subtitle}
        </p>
        {children}
      </div>
    </section>
  );
}
