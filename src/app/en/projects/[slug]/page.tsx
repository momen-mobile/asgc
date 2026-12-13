import type { Metadata } from "next";
import { enContent } from "@/data";
import { ProjectDetailPageView } from "@/components/Projects";
import { clipDescription, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return enContent.projects.items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = enContent.projects.items.find((item) => item.slug === slug);
  if (!project) return {};
  return pageMetadata({
    locale: "en",
    path: `/projects/${project.slug}/`,
    title: `${project.title} | ASGC`,
    description: clipDescription(project.summary),
  });
}

export default async function EnglishProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetailPageView locale="en" slug={slug} />;
}
