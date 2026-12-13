import type { Metadata } from "next";
import { ProjectsIndexPageView } from "@/components/Projects";
import { arContent } from "@/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "ar",
  path: "projects/",
  title: arContent.pageMeta.projects.title,
  description: arContent.pageMeta.projects.description,
});

export default function ArabicProjectsPage() {
  return <ProjectsIndexPageView locale="ar" />;
}
