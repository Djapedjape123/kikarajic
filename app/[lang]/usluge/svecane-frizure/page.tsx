import { pageMeta } from "@/lib/seo";
import { HAIRSTYLES } from "@/lib/services/hairstyles";
import type { Metadata } from "next";
import HairstylesPage from "@/components/services/HairstylesPage";
import { translations } from "@/lib/translations";

export async function generateMetadata({ params }: PageProps<"/[lang]/usluge/svecane-frizure">): Promise<Metadata> {
  const { lang } = await params;
  const L = lang === "en" ? "EN" : "SR";

  return pageMeta(lang, "/usluge/svecane-frizure", `${translations[L].nav.hairstyles} | Kika Rajić`, HAIRSTYLES[L].subtitle);
}

export default function SvecaneFrizurePage() {
  return <HairstylesPage />;
}
