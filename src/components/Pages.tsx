import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { getSiteContent } from "@/data";
import {
  contactEmailHref,
  site,
  telHref,
  waDisplay,
  waHref,
} from "@/data/site";
import { WhatsAppGlyph } from "./WhatsAppGlyph";
import type { Locale } from "@/types/site";
import {
  AboutMethodologySection,
  HeroSection,
  MetricsSection,
  ProjectsSection,
  ServicesSection,
} from "./HomeSections";
import { DynamicIcon } from "./IconMap";
import { ResponsiveImage } from "./ResponsiveImage";
import { ShareButton } from "./ShareButton";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { BackArrow, DirectionalArrow, PageHeader } from "./ui";
import { localeHref, localePrefix } from "@/lib/locale";

export function HomePageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return (
    <>
      <HeroSection content={content} />
      <AboutMethodologySection content={content} />
      <MetricsSection content={content} />
      <ServicesSection content={content} limit={6} />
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

      <section className="section-tight bg-white dark:bg-ink-950">
        <div className="container-page">
          <div className="overflow-hidden rounded-2xl border border-ink-200 bg-ink-900 shadow-sm dark:border-ink-800">
            <ResponsiveImage
              src="/assets/about-site.jpg"
              alt={about.pageHeading?.title ?? about.title}
              width={1920}
              height={1080}
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="aspect-video max-h-[520px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {about.extendedStory && (
        <section className="section bg-white pt-0 dark:bg-ink-950">
          <div className="container-page">
            <div className="grid gap-5 md:grid-cols-2">
              <Reveal>
                <div className="card-muted h-full p-6 sm:p-8">
                  <h2 className="text-xl font-bold text-[#182E48] dark:text-accent-400">
                    {about.extendedStory.missionTitle}
                  </h2>
                  <p className="mt-3 text-ink-700 dark:text-ink-300">
                    {about.extendedStory.missionText}
                  </p>
                </div>
              </Reveal>
              <Reveal delay={60}>
                <div className="card-muted h-full p-6 sm:p-8">
                  <h2 className="text-xl font-bold text-[#182E48] dark:text-accent-400">
                    {about.extendedStory.visionTitle}
                  </h2>
                  <p className="mt-3 text-ink-700 dark:text-ink-300">
                    {about.extendedStory.visionText}
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="mt-12">
              <h2 className="heading-section text-ink-900 dark:text-white">
                {about.extendedStory.valuesTitle}
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {about.extendedStory.values.map((value, idx) => (
                  <Reveal key={value.title} delay={idx * 50}>
                    <div className="card h-full p-5 sm:p-6">
                      <ShieldCheck
                        className="h-6 w-6 text-[#182E48] dark:text-accent-400"
                        aria-hidden="true"
                      />
                      <h3 className="heading-card mt-3 text-ink-900 dark:text-white">
                        {value.title}
                      </h3>
                      <p className="prose-body mt-2">{value.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {(about.extendedStory.qhseText ||
              about.extendedStory.commitmentText) && (
              <div className="mt-10 overflow-hidden rounded-2xl border border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-900/40">
                <div className="grid md:grid-cols-2">
                  {about.extendedStory.qhseText && (
                    <div className="p-6 sm:p-8">
                      <ShieldCheck
                        className="h-6 w-6 text-[#182E48] dark:text-accent-400"
                        aria-hidden="true"
                      />
                      <h2 className="mt-3 text-xl font-bold text-[#182E48] dark:text-accent-400">
                        {about.extendedStory.qhseTitle}
                      </h2>
                      <p className="mt-3 text-ink-700 dark:text-ink-300">
                        {about.extendedStory.qhseText}
                      </p>
                    </div>
                  )}
                  {about.extendedStory.commitmentText && (
                    <div className="border-t border-ink-200 p-6 sm:p-8 md:border-s md:border-t-0 dark:border-ink-800">
                      <BadgeCheck
                        className="h-6 w-6 text-[#182E48] dark:text-accent-400"
                        aria-hidden="true"
                      />
                      <h2 className="mt-3 text-xl font-bold text-[#182E48] dark:text-accent-400">
                        {about.extendedStory.commitmentTitle}
                      </h2>
                      <p className="mt-3 text-ink-700 dark:text-ink-300">
                        {about.extendedStory.commitmentText}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <AboutMethodologySection content={content} variant="list" />
      <MetricsSection content={content} />
    </>
  );
}

export function ServicesPageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return (
    <>
      <PageHeader
        eyebrow={
          content.services.pageHeading?.eyebrow ?? content.services.eyebrow
        }
        title={content.services.pageHeading?.title ?? content.services.title}
        subtitle={
          content.services.pageHeading?.subtitle ?? content.services.subtitle
        }
      />
      <ServicesSection content={content} showAllLink={false} hideHeading />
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

  const basePath = localePrefix(locale);
  const others = content.services.items
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-950">
        <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="container-page relative py-10 sm:py-14">
          <Link
            href={`${basePath}/services/`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#182E48] transition-colors hover:text-accent-600 dark:text-accent-400"
          >
            <BackArrow dir={content.dir} />
            <span>{content.common.backToServices}</span>
          </Link>

          <div className="mt-6 flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#182E48] text-white dark:bg-accent-500 dark:text-ink-950">
              <DynamicIcon name={service.icon} className="h-7 w-7" />
            </span>
            <div>
              <span className="font-mono text-sm font-bold text-[#182E48] dark:text-accent-400">
                {service.number}
              </span>
              <h1 className="heading-page text-ink-900 dark:text-white">
                {service.title}
              </h1>
            </div>
          </div>

          <p className="lede mt-5 max-w-3xl text-ink-600 dark:text-ink-300">
            {service.fullDescription}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`${basePath}/contact/`} className="btn btn-primary">
              <span>{content.contact.navLabel}</span>
              <DirectionalArrow dir={content.dir} />
            </Link>
            <Link href={`${basePath}/projects/`} className="btn btn-outline">
              <span>{content.projects.viewAllLabel}</span>
            </Link>
          </div>

          {service.image && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-ink-200 shadow-sm dark:border-ink-800">
              <ResponsiveImage
                src={service.image}
                alt={service.title}
                width={1440}
                height={1080}
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="h-56 w-full object-cover sm:h-80 lg:h-96"
              />
            </div>
          )}
        </div>
      </section>

      <section className="section bg-white dark:bg-ink-950">
        <div className="container-page">
          <div
            className={`grid gap-5 ${
              service.deliverables.length > 0 ? "lg:grid-cols-2" : ""
            }`}
          >
            <div className="card-muted p-6 sm:p-8">
              <h2 className="text-lg font-bold text-ink-900 dark:text-white">
                {content.common.serviceScope}
              </h2>
              <ul
                className={`mt-4 text-ink-700 dark:text-ink-300 ${
                  service.deliverables.length === 0
                    ? "grid gap-x-8 gap-y-3 sm:grid-cols-2"
                    : "space-y-3"
                }`}
              >
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#182E48] dark:text-accent-400"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.deliverables.length > 0 && (
              <div className="card-muted p-6 sm:p-8">
                <h2 className="text-lg font-bold text-ink-900 dark:text-white">
                  {content.common.keyDeliverables}
                </h2>
                <ul className="mt-4 space-y-3 text-ink-700 dark:text-ink-300">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-14">
            <h2 className="heading-section text-ink-900 dark:text-white">
              {content.common.relatedServices}
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`${basePath}/services/${item.slug}/`}
                  className="card card-hover group p-5 sm:p-6"
                >
                  <span className="font-mono text-xs font-bold text-[#182E48] dark:text-accent-400">
                    {item.number}
                  </span>
                  <h3 className="heading-card mt-2 text-ink-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="prose-body mt-2">{item.shortDescription}</p>
                  <span className="link-arrow mt-4">
                    <span>{content.services.learnMoreLabel}</span>
                    <DirectionalArrow dir={content.dir} />
                  </span>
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

      <section className="section bg-white dark:bg-ink-950">
        <div className="container-page max-w-5xl">
          <div className="card-muted flex flex-col justify-between gap-6 p-5 sm:flex-row sm:items-center sm:p-6">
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
                className="btn btn-primary"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{profile.downloadLabel}</span>
              </a>

              <ShareButton
                label={profile.shareLabel}
                copiedLabel={profile.copiedLabel}
                title={profile.shareTitle}
                text={profile.shareText}
                url={localeHref(locale, "/profile/")}
              />

              <a
                href={profile.webFile}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{profile.openLabel}</span>
              </a>
            </div>
          </div>

          <div className="mt-10 flex items-end justify-between gap-4">
            <h2 className="heading-section text-ink-900 dark:text-white">
              {locale === "en" ? "Profile pages" : "صفحات البروفايل"}
            </h2>
            <span className="shrink-0 text-sm font-semibold text-ink-500 dark:text-ink-400">
              <bdi dir="ltr">{profile.pages.length}</bdi>{" "}
              <span>{profile.pageLabel}</span>
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {profile.pages.map((src, index) => (
              <figure
                key={src}
                className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm dark:border-ink-800 dark:bg-ink-900"
              >
                <a
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${profile.title} — ${profile.pageLabel} ${index + 1}`}
                  className="block"
                >
                  <ResponsiveImage
                    src={src}
                    alt={`${profile.title} — ${profile.pageLabel} ${index + 1}`}
                    width={1684}
                    height={1201}
                    sizes="(min-width: 1024px) 960px, 100vw"
                    loading={index < 2 ? "eager" : "lazy"}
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

export function ContactPageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  const { contact } = content;
  const details = site.contact;

  return (
    <>
      <PageHeader
        eyebrow={contact.eyebrow}
        title={contact.title}
        subtitle={contact.subtitle}
      />

      <section className="section bg-white dark:bg-ink-950">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:flex lg:flex-col">
              <h2 className="heading-section text-ink-900 dark:text-white">
                {contact.directTitle}
              </h2>
              <p className="prose-body mt-2">{contact.directIntro}</p>

              {/* On a wide screen the form column is taller than this one. The
                  actions sit at the bottom of the row so the two columns finish
                  together instead of leaving a hole before the next section. */}
              <div className="lg:mt-auto lg:rounded-2xl lg:border lg:border-ink-200 lg:bg-ink-50 lg:p-6 xl:p-7 dark:lg:border-ink-800 dark:lg:bg-ink-900/40">
                <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  {details.phones.map((phone) => (
                    <a
                      key={phone}
                      href={telHref(phone)}
                      className="btn btn-outline btn-lg flex-1 justify-between"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>{contact.callLabel}</span>
                      </span>
                      <bdi
                        dir="ltr"
                        className="text-xs font-semibold opacity-80"
                      >
                        {phone}
                      </bdi>
                    </a>
                  ))}
                  {details.whatsappNumbers.map((number) => (
                    <a
                      key={number}
                      href={waHref(number)}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn btn-outline btn-lg flex-1 justify-between"
                    >
                      <span className="inline-flex items-center gap-2">
                        <WhatsAppGlyph className="h-5 w-5" />
                        <span>{contact.whatsappLabel}</span>
                      </span>
                      <bdi
                        dir="ltr"
                        className="text-xs font-semibold opacity-80"
                      >
                        {waDisplay(number)}
                      </bdi>
                    </a>
                  ))}
                </div>

                <dl className="mt-6 space-y-4 border-t border-ink-200 pt-6 text-sm dark:border-ink-800">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-ink-500"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                        {contact.emailLabel}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-ink-900 dark:text-white">
                        <a
                          href={contactEmailHref}
                          dir="ltr"
                          className="break-all"
                        >
                          {details.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                  {details.address && (
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink-500"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                          {contact.addressLabel}
                        </dt>
                        <dd className="mt-0.5 font-semibold text-ink-900 dark:text-white">
                          {details.address}
                        </dd>
                      </div>
                    </div>
                  )}
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="heading-section text-ink-900 dark:text-white">
                {contact.form.title}
              </h2>
              <p className="prose-body mt-2">{contact.form.intro}</p>
              <div className="mt-5">
                <ContactForm
                  content={contact.form}
                  email={details.email}
                  phones={details.phones}
                  whatsappNumbers={details.whatsappNumbers}
                  callLabel={contact.callLabel}
                  whatsappLabel={contact.whatsappLabel}
                />
              </div>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="heading-section text-ink-900 dark:text-white">
              {contact.linksTitle}
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {contact.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="card card-hover group p-5"
                >
                  <h3 className="heading-card text-ink-900 dark:text-white">
                    {link.title}
                  </h3>
                  <p className="prose-body mt-1.5">{link.description}</p>
                  <span className="link-arrow mt-3">
                    <span>{link.label}</span>
                    <DirectionalArrow dir={content.dir} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
