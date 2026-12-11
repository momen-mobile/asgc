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
  MetricsSection,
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
      <MetricsSection content={content} />
      <ServicesSection content={content} />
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
        eyebrow={about.pageHeading?.eyebrow ?? about.eyebrow}
        title={about.pageHeading?.title ?? about.title}
        subtitle={about.pageHeading?.subtitle ?? about.description}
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

            {(about.extendedStory.qhseText || about.extendedStory.commitmentText) && (
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {about.extendedStory.qhseText && (
                  <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-8 dark:border-slate-800 dark:bg-slate-900/60">
                    <h2 className="text-xl font-bold text-[#0f4c81] dark:text-sky-400">
                      {about.extendedStory.qhseTitle}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                      {about.extendedStory.qhseText}
                    </p>
                  </div>
                )}
                {about.extendedStory.commitmentText && (
                  <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-8 dark:border-slate-800 dark:bg-slate-900/60">
                    <h2 className="text-xl font-bold text-[#0f4c81] dark:text-sky-400">
                      {about.extendedStory.commitmentTitle}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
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
          <div
            className={`grid gap-8 ${
              service.deliverables.length > 0 ? "lg:grid-cols-3" : "lg:grid-cols-2"
            }`}
          >
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900/60">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {content.common.serviceScope}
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

            {service.deliverables.length > 0 && (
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
            )}

            <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white dark:border-slate-800">
              {service.standards.length > 0 ? (
                <>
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
                </>
              ) : (
                <h2 className="text-lg font-bold">{content.contact.eyebrow}</h2>
              )}
              <a
                href="#contact"
                className={`${
                  service.standards.length > 0 ? "mt-8" : "mt-4"
                } inline-flex w-full items-center justify-center rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-400`}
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
