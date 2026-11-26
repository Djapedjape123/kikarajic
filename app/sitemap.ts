import type { MetadataRoute } from "next";
import { PUBLIC_PATHS, SITE_URL } from "@/lib/seo";

// /sitemap.xml - sve javne stranice na oba jezika, svaka sa linkom na svoju drugu jezičku verziju
export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.flatMap((path) =>
    ["sr", "en"].map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      alternates: { languages: { sr: `${SITE_URL}/sr${path}`, en: `${SITE_URL}/en${path}` } },
    }))
  );
}
