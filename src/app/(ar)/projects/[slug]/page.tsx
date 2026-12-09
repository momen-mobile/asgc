import { arContent } from "@/data";
import { ProjectDetailPageView } from "@/components/Pages";

export function generateStaticParams() {
  return arContent.projects.items.map((item) => ({ slug: item.slug }));
}

export default async function ArabicProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetailPageView locale="ar" slug={slug} />;
}
