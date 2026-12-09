import { enContent } from "@/data";
import { ServiceDetailPageView } from "@/components/Pages";

export function generateStaticParams() {
  return enContent.services.items.map((item) => ({ slug: item.slug }));
}

export default async function EnglishServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ServiceDetailPageView locale="en" slug={slug} />;
}
