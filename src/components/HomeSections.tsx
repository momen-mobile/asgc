import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import { DynamicIcon } from "./IconMap";
import { Reveal } from "./Reveal";
import type { SiteContent } from "@/types/site";

function DirectionalArrow({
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

export function HeroSection({ content }: { content: SiteContent }) {
  const { hero, dir } = content;

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      {/* Hero Background Video & Poster */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/wheelhouse-day.jpg"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 dark:opacity-25"
        aria-hidden="true"
      >
        <source src="/assets/hero-banner.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/80 via-white/70 to-slate-50/95 dark:from-slate-950/85 dark:via-slate-950/75 dark:to-slate-950/95" />
      {/* Blueprint Engineering Grid & Ambient Accent */}
      <div className="bg-engineering-grid absolute inset-0 opacity-75" />
      <div
        className="pointer-events-none absolute -top-32 start-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/15"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0f4c81] shadow-xs backdrop-blur-xs dark:border-sky-800 dark:bg-slate-900/90 dark:text-sky-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{hero.badge}</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            {hero.title}
            <span className="mt-2 block text-[#0f4c81] dark:text-sky-400">
              {hero.titleHighlight}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={hero.primaryCtaHref}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f4c81] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#0c3d68] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <span>{hero.primaryCta}</span>
              <DirectionalArrow dir={dir} />
            </Link>

            <Link
              href={hero.secondaryCtaHref}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition-colors hover:border-[#0f4c81] hover:text-[#0f4c81] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              <span>{hero.secondaryCta}</span>
            </Link>
          </div>
        </div>

        {/* Bottom Architectural Stats Strip */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 shadow-xs sm:grid-cols-4 dark:border-slate-800 dark:bg-slate-800">
          {hero.statsStrip.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/95 p-5 backdrop-blur-xs sm:p-6 dark:bg-slate-900/95"
            >
              <p className="text-2xl font-extrabold tracking-tight text-[#0f4c81] sm:text-3xl dark:text-sky-400">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutMethodologySection({ content }: { content: SiteContent }) {
  const { about, dir } = content;

  return (
    <section
      id="methodology"
      className="bg-white py-20 sm:py-24 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0f4c81] dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-400">
                {about.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {about.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {about.description}
              </p>
            </div>
            <Link
              href={about.ctaHref}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#0f4c81] transition-colors hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
            >
              <span>{about.ctaLabel}</span>
              <DirectionalArrow dir={dir} />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.steps.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 80}>
              <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 transition-all hover:-translate-y-1 hover:border-sky-300 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-sky-700 dark:hover:bg-slate-900">
                {step.image && (
                  <div className="relative h-36 w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-extrabold text-slate-300 transition-colors group-hover:text-[#0f4c81] dark:text-slate-700 dark:group-hover:text-sky-400">
                      {step.number}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0f4c81] shadow-xs dark:bg-slate-800 dark:text-sky-400">
                      <DynamicIcon name={step.icon} className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnersSection({ content }: { content: SiteContent }) {
  const { partners } = content;

  return (
    <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              {partners.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {partners.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {partners.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {partners.items.map((partner, idx) => (
            <Reveal key={partner.name} delay={idx * 40}>
              <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-5 text-center transition-colors hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700">
                <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {partner.name}
                </span>
                <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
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
    <section className="relative overflow-hidden bg-slate-900 py-20 text-white sm:py-24 dark:bg-slate-950">
      <img
        src="/assets/solar-night.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        loading="lazy"
      />
      <div className="pointer-events-none absolute inset-0 bg-slate-950/75" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-400">
              {metrics.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {metrics.title}
            </h2>
            <p className="mt-3 text-base text-slate-300">{metrics.subtitle}</p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.items.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 80}>
              <div className="h-full rounded-2xl border border-slate-800 bg-slate-800/40 p-6 transition-colors hover:border-sky-500/40">
                <span className="font-mono text-xs font-bold text-sky-400">
                  {item.number}
                </span>
                <p className="mt-4 text-4xl font-extrabold tracking-tight text-white">
                  {item.value}
                </p>
                <h3 className="mt-2 text-base font-bold text-slate-100">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({
  content,
  showAllLink = true,
}: {
  content: SiteContent;
  showAllLink?: boolean;
}) {
  const { services, dir, locale } = content;
  const basePath = locale === "en" ? "/en" : "";

  return (
    <section
      id="services"
      className="bg-white py-20 sm:py-24 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0f4c81] dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-400">
                {services.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {services.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {services.subtitle}
              </p>
            </div>
            {showAllLink && (
              <Link
                href={`${basePath}/services`}
                className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#0f4c81] hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
              >
                <span>{services.viewAllLabel}</span>
                <DirectionalArrow dir={dir} />
              </Link>
            )}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 60}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 transition-all hover:-translate-y-1 hover:border-sky-400 hover:bg-white hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-sky-700 dark:hover:bg-slate-900">
                <div>
                  {service.image && (
                    <div className="relative h-44 w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-7">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-[#0f4c81] dark:text-sky-400">
                        {service.number}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0f4c81] shadow-xs transition-colors group-hover:bg-[#0f4c81] group-hover:text-white dark:bg-slate-800 dark:text-sky-400 dark:group-hover:bg-sky-500 dark:group-hover:text-slate-950">
                        <DynamicIcon name={service.icon} className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f4c81] dark:bg-sky-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-1">
                  <Link
                    href={`${basePath}/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0f4c81] transition-colors group-hover:text-sky-600 dark:text-sky-400 dark:group-hover:text-sky-300"
                  >
                    <span>{services.learnMoreLabel}</span>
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
  const basePath = locale === "en" ? "/en" : "";
  const displayed = limit ? projects.items.slice(0, limit) : projects.items;

  return (
    <section
      id="projects"
      className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0f4c81] dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-400">
                {projects.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {projects.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {projects.subtitle}
              </p>
            </div>
            {showAllLink && (
              <Link
                href={`${basePath}/projects`}
                className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#0f4c81] hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
              >
                <span>{projects.viewAllLabel}</span>
                <DirectionalArrow dir={dir} />
              </Link>
            )}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayed.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 70}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:border-sky-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700">
                {/* Architectural Visual Card Header */}
                <div
                  className={`relative flex h-48 flex-col justify-between overflow-hidden bg-gradient-to-br ${project.accentColor} bg-slate-100 p-5 dark:bg-slate-800/80`}
                >
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-slate-950/40" />
                    </>
                  ) : (
                    <div className="bg-engineering-grid absolute inset-0 opacity-60" />
                  )}
                  <div className="relative flex items-center justify-between">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0f4c81] shadow-xs dark:bg-slate-950/90 dark:text-sky-400">
                      {project.category}
                    </span>
                    <span className="rounded-md bg-slate-950/60 px-2 py-0.5 font-mono text-xs font-semibold text-white">
                      {project.year}
                    </span>
                  </div>
                  <div className="relative flex items-end justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-[#0f4c81] shadow-sm dark:bg-slate-950/90 dark:text-sky-400">
                      <DynamicIcon name={project.icon} className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-1 rounded-md bg-slate-950/60 px-2.5 py-1 text-xs font-medium text-white">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{project.location}</span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.specs.slice(0, 2).map((spec) => (
                        <span
                          key={spec.label}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          {spec.label}: <strong>{spec.value}</strong>
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`${basePath}/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0f4c81] transition-colors group-hover:text-sky-600 dark:text-sky-400 dark:group-hover:text-sky-300"
                    >
                      <span>{projects.viewProjectLabel}</span>
                      <DirectionalArrow dir={dir} />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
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
  const basePath = locale === "en" ? "/en" : "";

  return (
    <section
      id="insights"
      className="border-t border-slate-200 bg-white py-20 sm:py-24 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0f4c81] dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-400">
                {insights.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {insights.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {insights.subtitle}
              </p>
            </div>
            {showAllLink && (
              <Link
                href={`${basePath}/insights`}
                className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#0f4c81] hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
              >
                <span>{insights.viewAllLabel}</span>
                <DirectionalArrow dir={dir} />
              </Link>
            )}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {insights.items.slice(0, 3).map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 80}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60 transition-all hover:-translate-y-1 hover:border-sky-400 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-sky-700 dark:hover:bg-slate-900">
                <div>
                  {post.image && (
                    <div className="relative h-44 w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-6 pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="rounded-full bg-sky-50 px-2.5 py-1 font-semibold text-[#0f4c81] dark:bg-sky-950/60 dark:text-sky-400">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900 dark:text-white">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="m-6 mb-6 mt-5 border-t border-slate-200/70 pt-4 dark:border-slate-800">
                  <Link
                    href={`${basePath}/insights/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0f4c81] transition-colors group-hover:text-sky-600 dark:text-sky-400 dark:group-hover:text-sky-300"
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
