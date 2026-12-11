import { arContent } from "@/data";
import { ProjectDetailPageView } from "@/components/Projects";
import type { Metadata } from "next";

export function generateStaticParams() {
  return arContent.projects.items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = arContent.projects.items.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | ASGC`,
    description: project.summary,
  };
}

export default async function ArabicProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetailPageView locale="ar" slug={slug} />;
}
