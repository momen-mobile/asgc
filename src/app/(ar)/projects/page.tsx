import { ProjectsIndexPageView } from "@/components/Projects";

export const metadata = {
  title: "أعمالنا | ASGC",
  description:
    "صور من مواقع أعمال ASGC، مجمّعة حسب التخصص: لوحات التوزيع، لوحات التحكم، الأعمال الميكانيكية والتوليد، الصرف، تنسيق الحدائق، والتيار الخفيف.",
};

export default function ArabicProjectsPage() {
  return <ProjectsIndexPageView locale="ar" />;
}
