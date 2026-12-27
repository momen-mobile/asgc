import type { Metadata } from "next";
import { ProjectsIndexPageView } from "@/components/Projects";
import { enContent } from "@/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "projects/",
  title: enContent.pageMeta.projects.title,
  description: enContent.pageMeta.projects.description,
});

export default function EnglishProjectsPage() {
  return <ProjectsIndexPageView locale="en" />;
}
