import Link from "next/link";
import { Images, MapPin } from "lucide-react";
import { DynamicIcon } from "./IconMap";
import { ResponsiveImage } from "./ResponsiveImage";
import { Reveal } from "./Reveal";
import { DirectionalArrow, SectionHeading } from "./ui";
import type { SiteContent } from "@/types/site";
import { localePrefix } from "@/lib/locale";

const CARD_SIZES = "(min-width: 1280px) 384px, (min-width: 768px) 33vw, 100vw";

export function HeroSection({ content }: { content: SiteContent }) {
  const { hero, dir } = content;

  return (
    <section className="relative isolate overflow-hidden border-b border-ink-800 bg-ink-950 text-white">
      <ResponsiveImage
        src="/assets/hero-construction.jpg"
        alt=""
        width={1920}
        height={1080}
        sizes="100vw"
        priority
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-950/92 via-ink-950/80 to-ink-950/95" />
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 -z-10 opacity-40" />

      <div className="container-page relative py-14 sm:py-20 lg:py-28">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-400/30 bg-ink-900/70 px-3.5 py-1.5 text-xs font-semibold text-accent-300 backdrop-blur-sm">
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent-400"
              aria-hidden="true"
            />
            <span>{hero.badge}</span>
          </span>

          <h1 className="display-1 mt-5 text-white">
            {hero.title}
            <span className="mt-2 block text-accent-400">
              {hero.titleHighlight}
            </span>
          </h1>

          <p className="lede mt-5 max-w-2xl text-ink-200">{hero.subtitle}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href={hero.primaryCtaHref} className="btn btn-accent btn-lg">
              <span>{hero.primaryCta}</span>
              <DirectionalArrow dir={dir} />
            </Link>
            <Link
              href={hero.secondaryCtaHref}
              className="btn btn-on-dark btn-lg"
            >
              <span>{hero.secondaryCta}</span>
            </Link>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:mt-16 sm:grid-cols-4">
          {hero.statsStrip.map((stat) => (
            <li
              key={stat.label}
              className="bg-ink-950/85 px-4 py-4 sm:px-6 sm:py-5"
            >
              <p className="text-xl font-extrabold text-accent-400 sm:text-2xl">
                <bdi dir="ltr">{stat.value}</bdi>
              </p>
              <p className="mt-1 text-xs font-medium leading-snug text-ink-300 sm:text-sm">
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutMethodologySection({
  content,
  variant = "cards",
}: {
  content: SiteContent;
  /**
   * "cards" is the home page's photographic grid. "list" is the same six steps
   * as a numbered list, for the About page, which already carries the company
   * story and does not need the home page's grid repeated below it.
   */
  variant?: "cards" | "list";
}) {
  const { about, dir, locale } = content;
  const basePath = localePrefix(locale);

  return (
    <section id="methodology" className="section bg-white dark:bg-ink-950">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow={about.eyebrow}
            title={about.title}
            subtitle={about.description}
            action={
              variant === "list"
                ? undefined
                : {
                    label: about.ctaLabel,
                    href: about.ctaHref || `${basePath}/about/`,
                    dir,
                  }
            }
          />
        </Reveal>

        {variant === "list" ? (
          <Reveal className="mt-10">
            <ol className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
              {about.steps.map((step) => (
                <li
                  key={step.number}
                  className="border-t border-ink-200 pt-5 dark:border-ink-800"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm font-bold text-ink-500 dark:text-ink-400">
                      {step.number}
                    </span>
                    <h3 className="heading-card text-ink-900 dark:text-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="prose-body mt-2">{step.description}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        ) : (
          <Reveal className="mt-10">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {about.steps.map((step) => (
                <article
                  key={step.number}
                  className="card card-hover group flex h-full flex-col overflow-hidden"
                >
                  {step.image && (
                    <div className="relative aspect-[16/10] overflow-hidden bg-ink-100 dark:bg-ink-800">
                      <ResponsiveImage
                        src={step.image}
                        alt={step.title}
                        width={1440}
                        height={900}
                        sizes={CARD_SIZES}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-sm font-bold text-ink-500 dark:text-ink-400">
                        {step.number}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 text-[#182E48] dark:bg-ink-800 dark:text-accent-400">
                        <DynamicIcon name={step.icon} className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="heading-card mt-3 text-ink-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="prose-body mt-2">{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function PartnersSection({ content }: { content: SiteContent }) {
  const { partners } = content;
  if (partners.items.length === 0) return null;

  return (
    <section className="section-tight border-y border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-900/40">
      <div className="container-page">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">{partners.eyebrow}</span>
            <h2 className="heading-section mt-3 text-ink-900 dark:text-white">
              {partners.title}
            </h2>
            {partners.subtitle && (
              <p className="mt-2 text-ink-600 dark:text-ink-300">
                {partners.subtitle}
              </p>
            )}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {partners.items.map((partner, idx) => (
            <Reveal key={partner.name} delay={idx * 40}>
              <div className="card flex h-full flex-col items-center justify-center px-4 py-5 text-center">
                <span className="text-base font-extrabold text-ink-900 dark:text-white">
                  {partner.name}
                </span>
                <span className="mt-1 text-xs text-ink-500 dark:text-ink-400">
                  {partner.category}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MetricsSection({ content }: { content: SiteContent }) {
  const { metrics } = content;

  return (
    <section className="relative isolate overflow-hidden border-y border-white/10 bg-ink-900 py-14 text-white sm:py-16 dark:bg-ink-950">
      <ResponsiveImage
        src="/assets/metrics-solar.jpg"
        alt=""
        width={1920}
        height={1080}
        sizes="(min-width: 1024px) 800px, 100vw"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 -z-10 bg-ink-950/85" />

      <div className="container-page relative">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <div className="max-w-xl">
              <span className="inline-flex items-center rounded-full border border-accent-500/30 bg-accent-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-300">
                {metrics.eyebrow}
              </span>
              <h2 className="heading-section mt-4 text-white">
                {metrics.title}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-300 sm:text-end">
              {metrics.subtitle}
            </p>
          </div>
        </Reveal>

        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.items.map((item) => (
            <div key={item.number} className="border-t border-white/15 pt-4">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-base font-bold text-white">{item.label}</dt>
                <span className="shrink-0 rounded-full border border-accent-400/40 px-2 py-0.5 font-mono text-[0.7rem] font-bold uppercase tracking-wide text-accent-300">
                  {item.value}
                </span>
              </div>
              <dd className="mt-2 text-sm leading-relaxed text-ink-300">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ServicesSection({
  content,
  showAllLink = true,
  limit,
  hideHeading = false,
}: {
  content: SiteContent;
  showAllLink?: boolean;
  limit?: number;
  hideHeading?: boolean;
}) {
  const { services, dir, locale } = content;
  const basePath = localePrefix(locale);
  const items = limit ? services.items.slice(0, limit) : services.items;

  return (
    <section id="services" className="section bg-white dark:bg-ink-950">
      <div className="container-page">
        {hideHeading && <h2 className="sr-only">{services.title}</h2>}
        {!hideHeading && (
          <Reveal>
            <SectionHeading
              eyebrow={services.eyebrow}
              title={services.title}
              subtitle={services.subtitle}
              action={
                showAllLink
                  ? {
                      label: services.viewAllLabel,
                      href: `${basePath}/services/`,
                      dir,
                    }
                  : undefined
              }
            />
          </Reveal>
        )}

        <Reveal className={hideHeading ? "" : "mt-10"}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((service) => (
              <article
                key={service.slug}
                className="card card-hover group flex h-full flex-col overflow-hidden"
              >
                {service.image && (
                  <div className="relative aspect-[4/3] overflow-hidden bg-ink-100 dark:bg-ink-800">
                    <ResponsiveImage
                      src={service.image}
                      alt={service.title}
                      width={1440}
                      height={1080}
                      sizes={CARD_SIZES}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute start-3 top-3 rounded-full bg-white/95 px-2.5 py-1 font-mono text-xs font-bold text-[#182E48] dark:bg-ink-950/90 dark:text-accent-300">
                      {service.number}
                    </span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="heading-card text-ink-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="prose-body mt-2">{service.shortDescription}</p>

                  {/* On the services index the same list is one tap away on the
                      service page, so the card stays scannable on a phone. */}
                  {!hideHeading && (
                    <ul className="mt-4 space-y-2 border-t border-ink-100 pt-4 text-sm text-ink-600 dark:border-ink-800 dark:text-ink-300">
                      {service.features.slice(0, 4).map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link
                    href={`${basePath}/services/${service.slug}/`}
                    className="link-arrow mt-auto pt-5"
                  >
                    <span>{services.learnMoreLabel}</span>
                    <DirectionalArrow dir={dir} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProjectsSection({
  content,
  limit,
  showAllLink = true,
}: {
  content: SiteContent;
  limit?: number;
  showAllLink?: boolean;
}) {
  const { projects, dir, locale } = content;
  const basePath = localePrefix(locale);
  const displayed = limit ? projects.items.slice(0, limit) : projects.items;

  return (
    <section
      id="projects"
      className="section border-t border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-900/30"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow={projects.eyebrow}
            title={projects.title}
            subtitle={projects.subtitle}
            action={
              showAllLink
                ? {
                    label: projects.viewAllLabel,
                    href: `${basePath}/projects/`,
                    dir,
                  }
                : undefined
            }
          />
        </Reveal>

        <Reveal className="mt-10">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayed.map((project) => (
              <Link
                key={project.slug}
                href={`${basePath}/projects/${project.slug}/`}
                className="card card-hover group flex h-full flex-col overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink-100 dark:bg-ink-800">
                  {project.image ? (
                    <ResponsiveImage
                      src={project.image}
                      alt={project.imageAlt ?? project.title}
                      width={1440}
                      height={1080}
                      sizes={CARD_SIZES}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="bg-engineering-grid h-full w-full" />
                  )}
                  <span className="absolute start-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-[#182E48] dark:bg-ink-950/90 dark:text-accent-300">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="heading-card text-ink-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="prose-body mt-2 line-clamp-3">
                    {project.summary}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-ink-100 pt-4 dark:border-ink-800">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 dark:text-ink-400">
                      <Images className="h-4 w-4" aria-hidden="true" />
                      <bdi dir="ltr">{project.gallery?.length ?? 0}</bdi>
                      <span>{projects.photoCountLabel}</span>
                    </span>
                    <span className="link-arrow">
                      <span>{projects.viewProjectLabel}</span>
                      <DirectionalArrow dir={dir} />
                    </span>
                  </div>

                  {project.location && (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-ink-500 dark:text-ink-400">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.location}</span>
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function InsightsSection({
  content,
  showAllLink = true,
}: {
  content: SiteContent;
  showAllLink?: boolean;
}) {
  const { insights, dir, locale } = content;
  const basePath = localePrefix(locale);
  if (insights.items.length === 0) return null;

  return (
    <section
      id="insights"
      className="section border-t border-ink-200 bg-white dark:border-ink-800 dark:bg-ink-950"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow={insights.eyebrow}
            title={insights.title}
            subtitle={insights.subtitle}
            action={
              showAllLink
                ? {
                    label: insights.viewAllLabel,
                    href: `${basePath}/insights/`,
                    dir,
                  }
                : undefined
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {insights.items.slice(0, 3).map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 60}>
              <article className="card card-hover group flex h-full flex-col overflow-hidden">
                {post.image && (
                  <div className="relative aspect-[16/10] overflow-hidden bg-ink-100 dark:bg-ink-800">
                    <ResponsiveImage
                      src={post.image}
                      alt={post.title}
                      width={1440}
                      height={900}
                      sizes={CARD_SIZES}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="text-xs font-semibold text-accent-600 dark:text-accent-400">
                    {post.category}
                  </span>
                  <h3 className="heading-card mt-2 text-ink-900 dark:text-white">
                    {post.title}
                  </h3>
                  <p className="prose-body mt-2 line-clamp-3">{post.excerpt}</p>
                  <Link
                    href={`${basePath}/insights/${post.slug}/`}
                    className="link-arrow mt-auto pt-5"
                  >
                    <span>{insights.readMoreLabel}</span>
                    <DirectionalArrow dir={dir} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
