import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// /robots.txt - stranice za polaznike i za Kiku (odobravanje) ne idu u pretragu
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/sr/odobri", "/en/odobri", "/sr/moj-kurs", "/en/moj-kurs"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
