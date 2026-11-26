import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import CoursesCatalog from "@/components/courses/CoursesCatalog";
import { translations } from "@/lib/translations";

export async function generateMetadata({ params }: PageProps<"/[lang]/kursevi">): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[lang === "en" ? "EN" : "SR"];

  return pageMeta(lang, "/kursevi", `${t.nav.kursevi} | Kika Rajić`, t.seo.kursevi);
}

export default function KurseviPage() {
  return <CoursesCatalog />;
}
