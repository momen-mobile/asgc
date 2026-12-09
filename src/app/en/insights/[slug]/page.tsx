import { enContent } from "@/data";
import { InsightDetailPageView } from "@/components/Pages";

export function generateStaticParams() {
  return enContent.insights.items.map((item) => ({ slug: item.slug }));
}

export default async function EnglishInsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <InsightDetailPageView locale="en" slug={slug} />;
}
