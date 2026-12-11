import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { getSiteContent } from "@/data";
import type { Locale } from "@/types/site";
import {
  AboutMethodologySection,
  HeroSection,
  MetricsSection,
  ProjectsSection,
  ServicesSection,
} from "./HomeSections";
import { DynamicIcon } from "./IconMap";
import { ShareButton } from "./ShareButton";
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
    <section className="relative overflow-hidden border-b border-ink-200 bg-ink-50 py-16 sm:py-20 dark:border-ink-800 dark:bg-ink-950">
      <div className="bg-engineering-grid absolute inset-0 opacity-80" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center rounded-full border border-accent-200 bg-white px-3 py-1 text-xs font-semibold text-[#182E48] dark:border-accent-900 dark:bg-ink-900 dark:text-accent-400">
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-ink-900 sm:text-5xl dark:text-white">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg dark:text-ink-300">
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
      <MetricsSection content={content} />
      <ServicesSection content={content} />
      <ProjectsSection content={content} limit={3} />
    </>
  );
}

export function AboutPageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  const { about } = content;

  return (
    <>
      <PageHeader
        eyebrow={about.pageHeading?.eyebrow ?? about.eyebrow}
        title={about.pageHeading?.title ?? about.title}
        subtitle={about.pageHeading?.subtitle ?? about.description}
      />

      <section className="border-b border-ink-200 bg-white py-12 dark:border-ink-800 dark:bg-ink-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-ink-200 bg-ink-900 shadow-lg dark:border-ink-800">
            <img
              src="/assets/about-site.jpg"
              alt=""
              className="aspect-video max-h-[480px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {about.extendedStory && (
        <section className="bg-white py-16 sm:py-20 dark:bg-ink-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-2xl border border-ink-200 bg-ink-50/70 p-8 dark:border-ink-800 dark:bg-ink-900/60">
                  <h2 className="text-xl font-bold text-[#182E48] dark:text-accent-400">
                    {about.extendedStory.missionTitle}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-700 dark:text-ink-300">
                    {about.extendedStory.missionText}
                  </p>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <div className="h-full rounded-2xl border border-ink-200 bg-ink-50/70 p-8 dark:border-ink-800 dark:bg-ink-900/60">
                  <h2 className="text-xl font-bold text-[#182E48] dark:text-accent-400">
                    {about.extendedStory.visionTitle}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-700 dark:text-ink-300">
                    {about.extendedStory.visionText}
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="mt-12">
              <h2 className="text-2xl font-bold text-ink-900 dark:text-white">
                {about.extendedStory.valuesTitle}
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {about.extendedStory.values.map((val, idx) => (
                  <Reveal key={val.title} delay={idx * 60}>
                    <div className="h-full rounded-2xl border border-ink-200 bg-white p-6 dark:border-ink-800 dark:bg-ink-900">
                      <ShieldCheck className="h-6 w-6 text-[#182E48] dark:text-accent-400" />
                      <h3 className="mt-4 text-lg font-bold text-ink-900 dark:text-white">
                        {val.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                        {val.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {(about.extendedStory.qhseText || about.extendedStory.commitmentText) && (
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {about.extendedStory.qhseText && (
                  <div className="h-full rounded-2xl border border-ink-200 bg-ink-50/70 p-8 dark:border-ink-800 dark:bg-ink-900/60">
                    <h2 className="text-xl font-bold text-[#182E48] dark:text-accent-400">
                      {about.extendedStory.qhseTitle}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-ink-700 dark:text-ink-300">
                      {about.extendedStory.qhseText}
                    </p>
                  </div>
                )}
                {about.extendedStory.commitmentText && (
                  <div className="h-full rounded-2xl border border-ink-200 bg-ink-50/70 p-8 dark:border-ink-800 dark:bg-ink-900/60">
                    <h2 className="text-xl font-bold text-[#182E48] dark:text-accent-400">
                      {about.extendedStory.commitmentTitle}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-ink-700 dark:text-ink-300">
                      {about.extendedStory.commitmentText}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      <AboutMethodologySection content={content} />
      <MetricsSection content={content} />
    </>
  );
}

export function ServicesPageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return (
    <>
      <PageHeader
        eyebrow={content.services.pageHeading?.eyebrow ?? content.services.eyebrow}
        title={content.services.pageHeading?.title ?? content.services.title}
        subtitle={content.services.pageHeading?.subtitle ?? content.services.subtitle}
      />
      <ServicesSection content={content} showAllLink={false} />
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
      <section className="relative overflow-hidden border-b border-ink-200 bg-ink-50 py-14 sm:py-20 dark:border-ink-800 dark:bg-ink-950">
        <div className="bg-engineering-grid absolute inset-0 opacity-80" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`${basePath}/services`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#182E48] hover:text-accent-600 dark:text-accent-400"
          >
            <BackArrow dir={content.dir} />
            <span>{content.common.backToServices}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#182E48] text-white dark:bg-accent-500 dark:text-ink-950">
              <DynamicIcon name={service.icon} className="h-7 w-7" />
            </div>
            <div>
              <span className="font-mono text-sm font-bold text-[#182E48] dark:text-accent-400">
                {service.number}
              </span>
              <h1 className="text-3xl font-extrabold text-ink-900 sm:text-4xl dark:text-white">
                {service.title}
              </h1>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-600 sm:text-lg dark:text-ink-300">
            {service.fullDescription}
          </p>

          {service.image && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-ink-200 shadow-md dark:border-ink-800">
              <img
                src={service.image}
                alt={service.title}
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-ink-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`grid gap-8 ${
              service.deliverables.length > 0 ? "lg:grid-cols-2" : ""
            }`}
          >
            <div className="rounded-2xl border border-ink-200 bg-ink-50/70 p-6 dark:border-ink-800 dark:bg-ink-900/60">
              <h2 className="text-lg font-bold text-ink-900 dark:text-white">
                {content.common.serviceScope}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-700 dark:text-ink-300">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#182E48] dark:text-accent-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.deliverables.length > 0 && (
              <div className="rounded-2xl border border-ink-200 bg-ink-50/70 p-6 dark:border-ink-800 dark:bg-ink-900/60">
                <h2 className="text-lg font-bold text-ink-900 dark:text-white">
                  {content.common.keyDeliverables}
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-ink-700 dark:text-ink-300">
                  {service.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-ink-900 dark:text-white">
              {content.common.relatedServices}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`${basePath}/services/${item.slug}`}
                  className="rounded-2xl border border-ink-200 bg-ink-50/50 p-6 transition-colors hover:border-accent-400 dark:border-ink-800 dark:bg-ink-900/50"
                >
                  <span className="font-mono text-xs font-bold text-[#182E48] dark:text-accent-400">
                    {item.number}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-ink-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">
                    {item.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

    </>
  );
}

export function ProfilePageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  const { profile } = content;

  return (
    <>
      <PageHeader
        eyebrow={profile.eyebrow}
        title={profile.title}
        subtitle={profile.subtitle}
      />

      <section className="bg-white py-12 sm:py-16 dark:bg-ink-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-ink-200 bg-ink-50/70 p-6 sm:flex-row sm:items-center dark:border-ink-800 dark:bg-ink-900/60">
            <div>
              <p className="text-sm font-bold text-ink-900 dark:text-white">
                {profile.fileMeta}
              </p>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-ink-500 dark:text-ink-400">
                {profile.viewerNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={profile.downloadFile}
                download={profile.fileName}
                className="inline-flex items-center gap-2 rounded-xl bg-[#182E48] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1F3A57] dark:bg-accent-500 dark:text-ink-950 dark:hover:bg-accent-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{profile.downloadLabel}</span>
              </a>

              <ShareButton
                label={profile.shareLabel}
                copiedLabel={profile.copiedLabel}
                title={profile.shareTitle}
                text={profile.shareText}
                url={locale === "en" ? "/en/profile/" : "/profile/"}
              />

              <a
                href={profile.webFile}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-ink-300 bg-white px-4 py-3 text-sm font-semibold text-ink-700 transition-colors hover:border-accent-500/50 hover:text-[#182E48] dark:border-ink-800 dark:bg-ink-900 dark:text-ink-200 dark:hover:border-accent-400/50 dark:hover:text-accent-400"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{profile.openLabel}</span>
              </a>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {profile.pages.map((src, index) => (
              <figure
                key={src}
                className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-lg dark:border-ink-800 dark:bg-ink-900"
              >
                <a
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${profile.title} — ${profile.pageLabel} ${index + 1}`}
                  className="block"
                >
                  <img
                    src={src}
                    alt={`${profile.title} — ${profile.pageLabel} ${index + 1}`}
                    width={1684}
                    height={1191}
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                    className="block h-auto w-full bg-white"
                  />
                </a>
                <figcaption className="border-t border-ink-200 px-4 py-2 text-center text-xs font-semibold text-ink-500 dark:border-ink-800 dark:text-ink-400">
                  {profile.pageLabel} {index + 1} / {profile.pages.length}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
