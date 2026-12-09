import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  User,
} from "lucide-react";
import { getSiteContent } from "@/data";
import type { Locale } from "@/types/site";
import {
  AboutMethodologySection,
  HeroSection,
  InsightsSection,
  MetricsSection,
  PartnersSection,
  ProjectsSection,
  ServicesSection,
} from "./HomeSections";
import { ContactSection } from "./ContactSection";
import { DynamicIcon } from "./IconMap";
import { Reveal } from "./Reveal";

function BackArrow({ dir }: { dir: "rtl" | "ltr" }) {
  return dir === "rtl" ? (
    <ArrowRight className="h-4 w-4" aria-hidden="true" />
  ) : (
    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
  );
}

function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-950">
      <div className="bg-engineering-grid absolute inset-0 opacity-80" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center rounded-full border border-sky-200 bg-white px-3 py-1 text-xs font-semibold text-[#0f4c81] dark:border-sky-900 dark:bg-slate-900 dark:text-sky-400">
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

export function HomePageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return (
    <>
      <HeroSection content={content} />
      <AboutMethodologySection content={content} />
      <PartnersSection content={content} />
      <MetricsSection content={content} />
      <ServicesSection content={content} />
      <ProjectsSection content={content} limit={6} />
      <InsightsSection content={content} />
      <ContactSection content={content} />
    </>
  );
}

export function AboutPageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  const { about } = content;

  return (
    <>
      <PageHeader
        eyebrow={about.eyebrow}
        title={about.title}
        subtitle={about.description}
      />

      <section className="border-b border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg dark:border-slate-800">
            <video
              autoPlay
              muted
              loop
              playsInline
              controls
              poster="/assets/site-aerial.jpg"
              className="aspect-video max-h-[480px] w-full object-cover"
            >
              <source src="/assets/about-hero.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {about.extendedStory && (
        <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-8 dark:border-slate-800 dark:bg-slate-900/60">
                  <h2 className="text-xl font-bold text-[#0f4c81] dark:text-sky-400">
                    {about.extendedStory.missionTitle}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                    {about.extendedStory.missionText}
                  </p>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-8 dark:border-slate-800 dark:bg-slate-900/60">
                  <h2 className="text-xl font-bold text-[#0f4c81] dark:text-sky-400">
                    {about.extendedStory.visionTitle}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                    {about.extendedStory.visionText}
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="mt-12">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {about.extendedStory.valuesTitle}
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {about.extendedStory.values.map((val, idx) => (
                  <Reveal key={val.title} delay={idx * 60}>
                    <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                      <ShieldCheck className="h-6 w-6 text-[#0f4c81] dark:text-sky-400" />
                      <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                        {val.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {val.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <AboutMethodologySection content={content} />
      <MetricsSection content={content} />
      <PartnersSection content={content} />
      <ContactSection content={content} />
    </>
  );
}

export function ServicesPageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return (
    <>
      <PageHeader
        eyebrow={content.services.eyebrow}
        title={content.services.title}
        subtitle={content.services.subtitle}
      />
      <ServicesSection content={content} showAllLink={false} />
      <ContactSection content={content} />
    </>
  );
}

export function ServiceDetailPageView({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const content = getSiteContent(locale);
  const service = content.services.items.find((item) => item.slug === slug);
  if (!service) notFound();

  const basePath = locale === "en" ? "/en" : "";
  const others = content.services.items.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50 py-14 sm:py-20 dark:border-slate-800 dark:bg-slate-950">
        <div className="bg-engineering-grid absolute inset-0 opacity-80" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`${basePath}/services`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f4c81] hover:text-sky-600 dark:text-sky-400"
          >
            <BackArrow dir={content.dir} />
            <span>{content.common.backToServices}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0f4c81] text-white dark:bg-sky-500 dark:text-slate-950">
              <DynamicIcon name={service.icon} className="h-7 w-7" />
            </div>
            <div>
              <span className="font-mono text-sm font-bold text-[#0f4c81] dark:text-sky-400">
                {service.number}
              </span>
              <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
                {service.title}
              </h1>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {service.fullDescription}
          </p>

          {service.image && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 shadow-md dark:border-slate-800">
              <img
                src={service.image}
                alt={service.title}
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900/60">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {content.services.eyebrow}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0f4c81] dark:text-sky-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900/60">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {content.common.keyDeliverables}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
                {service.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white dark:border-slate-800">
              <h2 className="text-lg font-bold">{content.common.standardsCompliance}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.standards.map((std) => (
                  <span
                    key={std}
                    className="rounded-lg border border-sky-500/30 bg-sky-500/15 px-3 py-1.5 font-mono text-xs font-bold text-sky-300"
                  >
                    {std}
                  </span>
                ))}
              </div>
              <a
                href="#contact"
                className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-400"
              >
                {content.common.requestQuote}
              </a>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {content.common.relatedServices}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`${basePath}/services/${item.slug}`}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-colors hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <span className="font-mono text-xs font-bold text-[#0f4c81] dark:text-sky-400">
                    {item.number}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    {item.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactSection content={content} defaultService={service.slug} />
    </>
  );
}

export function ProjectsPageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return (
    <>
      <PageHeader
        eyebrow={content.projects.eyebrow}
        title={content.projects.title}
        subtitle={content.projects.subtitle}
      />
      <ProjectsSection content={content} showAllLink={false} />
      <ContactSection content={content} />
    </>
  );
}

export function ProjectDetailPageView({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const content = getSiteContent(locale);
  const project = content.projects.items.find((item) => item.slug === slug);
  if (!project) notFound();

  const basePath = locale === "en" ? "/en" : "";

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50 py-14 sm:py-20 dark:border-slate-800 dark:bg-slate-950">
        <div className="bg-engineering-grid absolute inset-0 opacity-80" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`${basePath}/projects`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f4c81] hover:text-sky-600 dark:text-sky-400"
          >
            <BackArrow dir={content.dir} />
            <span>{content.common.backToProjects}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-[#0f4c81] dark:bg-sky-950 dark:text-sky-400">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5" />
              {project.location}
            </span>
            <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
              {project.year}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {project.summary}
          </p>

          {project.image && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 shadow-md dark:border-slate-800">
              <img
                src={project.image}
                alt={project.title}
                className="h-64 w-full object-cover sm:h-96"
              />
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7 dark:border-slate-800 dark:bg-slate-900/60">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {content.common.projectChallenge}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.challenge}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7 dark:border-slate-800 dark:bg-slate-900/60">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {content.common.projectSolution}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.solution}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {content.common.projectResults}
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.results.map((res) => (
                    <li
                      key={res}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white dark:border-slate-800">
                <h2 className="text-lg font-bold">{content.common.projectSpecs}</h2>
                <dl className="mt-5 divide-y divide-slate-800 text-sm">
                  {project.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between py-3"
                    >
                      <dt className="text-slate-400">{spec.label}</dt>
                      <dd className="font-mono font-bold text-sky-400">
                        <bdi dir="ltr">{spec.value}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
                <a
                  href="#contact"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-400"
                >
                  {content.common.requestQuote}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection content={content} />
    </>
  );
}

export function InsightsPageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return (
    <>
      <PageHeader
        eyebrow={content.insights.eyebrow}
        title={content.insights.title}
        subtitle={content.insights.subtitle}
      />
      <InsightsSection content={content} showAllLink={false} />
      <ContactSection content={content} />
    </>
  );
}

export function InsightDetailPageView({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const content = getSiteContent(locale);
  const article = content.insights.items.find((item) => item.slug === slug);
  if (!article) notFound();

  const basePath = locale === "en" ? "/en" : "";

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50 py-14 sm:py-20 dark:border-slate-800 dark:bg-slate-950">
        <div className="bg-engineering-grid absolute inset-0 opacity-80" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`${basePath}/insights`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f4c81] hover:text-sky-600 dark:text-sky-400"
          >
            <BackArrow dir={content.dir} />
            <span>{content.common.backToInsights}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
            <span className="rounded-full bg-sky-100 px-3 py-1 font-bold text-[#0f4c81] dark:bg-sky-950 dark:text-sky-400">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl dark:text-white">
            {article.title}
          </h1>

          <div className="mt-6 flex items-center gap-3 text-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0f4c81]/10 text-[#0f4c81] dark:bg-sky-500/15 dark:text-sky-400">
              <User className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{article.author}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{article.authorRole}</p>
            </div>
          </div>
        </div>
      </section>

      <article className="bg-white py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {article.image && (
            <div className="mb-10 overflow-hidden rounded-2xl border border-slate-200 shadow-md dark:border-slate-800">
              <img
                src={article.image}
                alt={article.title}
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
          )}
          <div className="space-y-6 text-base leading-loose text-slate-700 sm:text-lg dark:text-slate-300">
            {article.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {content.common.keyTakeaways}
            </h2>
            <ul className="mt-4 space-y-3">
              {article.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0f4c81] dark:text-sky-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <ContactSection content={content} />
    </>
  );
}

export function CareersPageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  const { careers } = content;

  return (
    <>
      <PageHeader
        eyebrow={careers.eyebrow}
        title={careers.title}
        subtitle={careers.subtitle}
      />

      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {careers.cultureTitle}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {careers.culturePoints.map((pt, idx) => (
              <Reveal key={pt.title} delay={idx * 60}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900/60">
                  <Briefcase className="h-6 w-6 text-[#0f4c81] dark:text-sky-400" />
                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                    {pt.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pt.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {careers.openingsTitle}
            </h2>
            <div className="mt-6 space-y-6">
              {careers.openings.map((job, idx) => (
                <Reveal key={job.id} delay={idx * 70}>
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-sky-400 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded-full bg-sky-50 px-3 py-1 font-bold text-[#0f4c81] dark:bg-sky-950 dark:text-sky-400">
                            {job.department}
                          </span>
                          <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            {job.location}
                          </span>
                          <span className="rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                            {job.type}
                          </span>
                        </div>
                        <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                          {job.title}
                        </h3>
                      </div>

                      <a
                        href="#contact"
                        className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#0f4c81] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0c3d68] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                      >
                        {careers.applyLabel}
                      </a>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {job.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
                      {job.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f4c81] dark:bg-sky-400" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactSection content={content} />
    </>
  );
}

export function ContactPageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return (
    <>
      <PageHeader
        eyebrow={content.contact.eyebrow}
        title={content.contact.title}
        subtitle={content.contact.subtitle}
      />
      <ContactSection content={content} />
    </>
  );
}
