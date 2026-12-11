import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Images } from "lucide-react";
import { getSiteContent } from "@/data";
import type { Locale, ProjectItem } from "@/types/site";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectVideo } from "./ProjectVideo";
import { Reveal } from "./Reveal";

function BackArrow({ dir }: { dir: "rtl" | "ltr" }) {
  return dir === "rtl" ? (
    <ArrowRight className="h-4 w-4" aria-hidden="true" />
  ) : (
    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
  );
}

function ForwardArrow({ dir }: { dir: "rtl" | "ltr" }) {
  return dir === "rtl" ? (
    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
  ) : (
    <ArrowRight className="h-4 w-4" aria-hidden="true" />
  );
}

function photoCount(project: ProjectItem) {
  return project.gallery?.length ?? 0;
}

export function ProjectsIndexPageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  const { projects, dir } = content;
  const basePath = locale === "en" ? "/en" : "";

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-200 bg-ink-50 py-16 sm:py-20 dark:border-ink-800 dark:bg-ink-950">
        <div className="bg-engineering-grid absolute inset-0 opacity-80" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-accent-200 bg-white px-3 py-1 text-xs font-semibold text-[#182E48] dark:border-accent-900 dark:bg-ink-900 dark:text-accent-400">
            {projects.pageHeading.eyebrow}
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-ink-900 sm:text-5xl dark:text-white">
            {projects.pageHeading.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg dark:text-ink-300">
            {projects.pageHeading.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 dark:bg-ink-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.items.map((project, index) => (
              <Reveal key={project.slug} delay={index * 60}>
                <Link
                  href={`${basePath}/projects/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white transition-all hover:-translate-y-1 hover:border-accent-400 hover:shadow-lg dark:border-ink-800 dark:bg-ink-900 dark:hover:border-accent-700"
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-ink-100 dark:bg-ink-800">
                    {project.image && (
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        width={1440}
                        height={1080}
                        loading={index < 3 ? "eager" : "lazy"}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute start-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#182E48] shadow-xs dark:bg-ink-950/90 dark:text-accent-400">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="text-xl font-bold leading-snug text-ink-900 dark:text-white">
                      {project.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                      {project.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-ink-100 pt-4 dark:border-ink-800">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 dark:text-ink-400">
                        <Images className="h-4 w-4" aria-hidden="true" />
                        <bdi dir="ltr">{photoCount(project)}</bdi>
                        <span>{projects.photoCountLabel}</span>
                      </span>
                      <span className="inline-flex items-center gap-2 text-sm font-bold text-[#182E48] transition-colors group-hover:text-accent-600 dark:text-accent-400 dark:group-hover:text-accent-300">
                        <span>{projects.viewGalleryLabel}</span>
                        <ForwardArrow dir={dir} />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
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
  const { projects, common, dir } = content;
  const project = projects.items.find((item) => item.slug === slug);
  if (!project) notFound();

  const basePath = locale === "en" ? "/en" : "";
  const others = projects.items.filter((item) => item.slug !== slug);
  const photos = project.gallery ?? [];

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-200 bg-ink-50 py-14 sm:py-18 dark:border-ink-800 dark:bg-ink-950">
        <div className="bg-engineering-grid absolute inset-0 opacity-80" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`${basePath}/projects`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#182E48] hover:text-accent-600 dark:text-accent-400"
          >
            <BackArrow dir={dir} />
            <span>{common.backToProjects}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full border border-accent-200 bg-white px-3 py-1 text-xs font-semibold text-[#182E48] dark:border-accent-900 dark:bg-ink-900 dark:text-accent-400">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-900/5 px-3 py-1 text-xs font-medium text-ink-600 dark:bg-white/10 dark:text-ink-300">
              <Images className="h-3.5 w-3.5" aria-hidden="true" />
              <bdi dir="ltr">{photos.length}</bdi>
              <span>{projects.photoCountLabel}</span>
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight text-ink-900 sm:text-5xl dark:text-white">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-600 sm:text-lg dark:text-ink-300">
            {project.challenge || project.summary}
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16 dark:bg-ink-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectGallery
            photos={photos}
            dir={dir}
            labels={{
              openPhotoLabel: projects.openPhotoLabel,
              closeLabel: projects.closeLabel,
              previousLabel: projects.previousLabel,
              nextLabel: projects.nextLabel,
              photoLabel: projects.photoLabel,
            }}
          />

          {project.video && (
            <ProjectVideo src={project.video.src} poster={project.video.poster} />
          )}
        </div>
      </section>

      <section className="border-t border-ink-200 bg-ink-50 py-16 dark:border-ink-800 dark:bg-ink-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-ink-900 dark:text-white">
            {projects.otherPackagesLabel}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`${basePath}/projects/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-ink-200 bg-white transition-colors hover:border-accent-400 dark:border-ink-800 dark:bg-ink-900"
              >
                <div className="relative aspect-16/10 overflow-hidden bg-ink-100 dark:bg-ink-800">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.imageAlt ?? item.title}
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-ink-500 dark:text-ink-400">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-ink-900 dark:text-white">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
