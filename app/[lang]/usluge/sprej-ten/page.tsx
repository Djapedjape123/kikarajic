import { pageMeta } from "@/lib/seo";
import { SPRAY_TAN } from "@/lib/services/sprayTan";
import type { Metadata } from "next";
import SprayTanPage from "@/components/services/SprayTanPage";
import { translations } from "@/lib/translations";

export async function generateMetadata({ params }: PageProps<"/[lang]/usluge/sprej-ten">): Promise<Metadata> {
  const { lang } = await params;
  const L = lang === "en" ? "EN" : "SR";

  return pageMeta(lang, "/usluge/sprej-ten", `${translations[L].nav.sprayTan} | Kika Rajić`, SPRAY_TAN[L].subtitle);
}

export default function SprejTenPage() {
  return <SprayTanPage />;
}
