import { arContent } from "@/data";
import { InsightDetailPageView } from "@/components/Pages";

export function generateStaticParams() {
  return arContent.insights.items.map((item) => ({ slug: item.slug }));
}

export default async function ArabicInsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <InsightDetailPageView locale="ar" slug={slug} />;
}
