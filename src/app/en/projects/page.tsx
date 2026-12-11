import { ProjectsIndexPageView } from "@/components/Projects";

export const metadata = {
  title: "Our work | ASGC",
  description:
    "Photographs from ASGC sites, grouped by discipline: switchgear and distribution, control panels, mechanical and power generation, drainage, landscaping and low-current systems.",
};

export default function EnglishProjectsPage() {
  return <ProjectsIndexPageView locale="en" />;
}
