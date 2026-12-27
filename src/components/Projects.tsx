import Link from "next/link";
import { notFound } from "next/navigation";
import { Images, Play } from "lucide-react";
import { getSiteContent } from "@/data";
import type { Locale, ProjectItem } from "@/types/site";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectVideo } from "./ProjectVideo";
import { ResponsiveImage } from "./ResponsiveImage";
import { Reveal } from "./Reveal";
import { ProjectsAnchorScroll } from "./ProjectsAnchorScroll";
import { BackArrow, DirectionalArrow, PageHeader } from "./ui";
import { localePrefix } from "@/lib/locale";

const CARD_SIZES = "(min-width: 1280px) 384px, (min-width: 768px) 50vw, 100vw";

function photoCount(project: ProjectItem) {
  return project.gallery?.length ?? 0;
}

export function ProjectsIndexPageView({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  const { projects, dir } = content;
  const basePath = localePrefix(locale);

  return (
    <>
      <ProjectsAnchorScroll />
      <PageHeader
        eyebrow={projects.pageHeading.eyebrow}
        title={projects.pageHeading.title}
        subtitle={projects.pageHeading.subtitle}
      />

      <section className="section bg-white dark:bg-ink-950">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.items.map((project, index) => {
              // Three photographs of the work on every card: the cover, plus two
              // more from the same package. A stranger scanning the index sees
              // the range of the work without opening anything.
              const extra = (project.gallery ?? []).slice(1, 3);
              const remaining = photoCount(project) - 1 - extra.length;
              return (
                <Reveal
                  key={project.slug}
                  delay={index * 50}
                  className="h-full"
                >
                  <Link
                    id={project.slug}
                    href={`${basePath}/projects/${project.slug}/`}
                    className="card card-hover group flex h-full scroll-mt-28 flex-col overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-100 dark:bg-ink-800">
                      <div className="absolute inset-y-0 start-0 w-2/3 overflow-hidden">
                        {project.image && (
                          <ResponsiveImage
                            src={project.image}
                            alt={project.imageAlt ?? project.title}
                            width={1440}
                            height={1080}
                            sizes={CARD_SIZES}
                            loading={index < 3 ? "eager" : "lazy"}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        )}
                        <span className="absolute start-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-[#182E48] dark:bg-ink-950/90 dark:text-accent-300">
                          {project.category}
                        </span>
                        {project.videos?.[0] && (
                          <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full bg-ink-950/85 px-2.5 py-1 text-xs font-bold text-white">
                            <Play
                              className="h-3 w-3"
                              fill="currentColor"
                              aria-hidden="true"
                            />
                            <span>{project.videos[0].chipLabel}</span>
                          </span>
                        )}
                      </div>

                      {extra.length > 0 && (
                        <div className="absolute inset-y-0 end-0 flex w-1/3 flex-col gap-px">
                          {extra.map((photo, photoIndex) => (
                            <div
                              key={photo.src}
                              className="relative min-h-0 flex-1 overflow-hidden bg-ink-100 dark:bg-ink-800"
                            >
                              <ResponsiveImage
                                src={photo.src}
                                alt=""
                                width={photo.width}
                                height={photo.height}
                                sizes="(min-width: 1280px) 130px, (min-width: 768px) 17vw, 32vw"
                                className="absolute inset-0 h-full w-full object-cover"
                              />
                              {photoIndex === extra.length - 1 &&
                                remaining > 0 && (
                                  <span
                                    aria-hidden="true"
                                    className="absolute inset-0 grid place-items-center bg-ink-950/55 text-sm font-bold text-white"
                                  >
                                    <bdi dir="ltr">+{remaining}</bdi>
                                  </span>
                                )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h2 className="heading-card text-ink-900 dark:text-white">
                        {project.title}
                      </h2>
                      <p className="prose-body mt-2 line-clamp-3">
                        {project.summary}
                      </p>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-ink-100 pt-4 dark:border-ink-800">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 dark:text-ink-400">
                          <Images className="h-4 w-4" aria-hidden="true" />
                          <bdi dir="ltr">{photoCount(project)}</bdi>
                          <span>{projects.photoCountLabel}</span>
                        </span>
                        <span className="link-arrow">
                          <span>{projects.viewGalleryLabel}</span>
                          <DirectionalArrow dir={dir} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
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

  const basePath = localePrefix(locale);
  const others = projects.items.filter((item) => item.slug !== slug);
  const photos = project.gallery ?? [];

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-950">
        <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="container-page relative py-10 sm:py-14">
          <Link
            href={`${basePath}/projects/#${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#182E48] transition-colors hover:text-accent-600 dark:text-accent-400"
          >
            <BackArrow dir={dir} />
            <span>{common.backToProjects}</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="eyebrow">{project.category}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-900/5 px-3 py-1 text-xs font-semibold text-ink-600 dark:bg-white/10 dark:text-ink-300">
              <Images className="h-3.5 w-3.5" aria-hidden="true" />
              <bdi dir="ltr">{photos.length}</bdi>
              <span>{projects.photoCountLabel}</span>
            </span>
          </div>

          <h1 className="heading-page mt-4 max-w-4xl text-ink-900 dark:text-white">
            {project.title}
          </h1>
          <p className="lede mt-4 max-w-3xl text-ink-600 dark:text-ink-300">
            {project.challenge || project.summary}
          </p>
        </div>
      </section>

      <section className="section-tight bg-white dark:bg-ink-950">
        <div className="container-page">
          {project.videos?.map((video) => (
            <ProjectVideo key={video.src} video={video} />
          ))}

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
        </div>
      </section>

      <section className="section border-t border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-900/30">
        <div className="container-page">
          <h2 className="heading-section text-ink-900 dark:text-white">
            {projects.otherPackagesLabel}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`${basePath}/projects/${item.slug}/`}
                className="card card-hover group overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-ink-100 dark:bg-ink-800">
                  {item.image && (
                    <ResponsiveImage
                      src={item.image}
                      alt={item.imageAlt ?? item.title}
                      width={1440}
                      height={900}
                      sizes={CARD_SIZES}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-ink-500 dark:text-ink-400">
                    {item.category}
                  </span>
                  <h3 className="heading-card mt-1.5 text-ink-900 dark:text-white">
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
