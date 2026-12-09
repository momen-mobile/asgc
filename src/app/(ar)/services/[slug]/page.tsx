import { arContent } from "@/data";
import { ServiceDetailPageView } from "@/components/Pages";

export function generateStaticParams() {
  return arContent.services.items.map((item) => ({ slug: item.slug }));
}

export default async function ArabicServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ServiceDetailPageView locale="ar" slug={slug} />;
}
