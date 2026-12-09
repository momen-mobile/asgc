import { enContent } from "@/data";
import { ProjectDetailPageView } from "@/components/Pages";

export function generateStaticParams() {
  return enContent.projects.items.map((item) => ({ slug: item.slug }));
}

export default async function EnglishProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetailPageView locale="en" slug={slug} />;
}
