import type { Metadata } from "next";
import { arContent } from "@/data";
import { ServiceDetailPageView } from "@/components/Pages";
import { clipDescription, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return arContent.services.items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = arContent.services.items.find((item) => item.slug === slug);
  if (!service) return {};
  return pageMetadata({
    locale: "ar",
    path: `/services/${service.slug}/`,
    title: `${service.title} | ASGC`,
    description: clipDescription(service.shortDescription),
  });
}

export default async function ArabicServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ServiceDetailPageView locale="ar" slug={slug} />;
}
