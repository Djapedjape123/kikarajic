import type { Metadata } from "next";

// Pravi domen sajta. Kad se pređe na svoj domen, menja se samo env NEXT_PUBLIC_SITE_URL na Vercel-u.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kikarajic.vercel.app";

// Slika koja se vidi kad se link podeli (Instagram, WhatsApp, Viber...). f_jpg jer neki botovi ne čitaju avif/webp.
const OG_IMAGE =
  "https://res.cloudinary.com/duomot4hp/image/upload/c_fill,g_face,w_1200,h_630,f_jpg,q_auto/v1788264843/54E45CA6-5F90-4244-97DA-5B1332C2C2CA.JPG_n3kffz.jpg";

// Javne stranice (bez /sr, /en) - koristi ih sitemap.ts
export const PUBLIC_PATHS = [
  "",
  "/o-meni",
  "/kursevi",
  "/usluge/sprej-ten",
  "/usluge/svecane-frizure",
  "/edukacije/skola-sminkanja",
  "/edukacije/bazna",
  "/edukacije/usavrsavanje",
  "/edukacije/perfect-yourself",
  "/edukacije/worksshops",
];

// Metapodaci jedne stranice: naslov, opis, canonical, sr/en verzija (hreflang) i slika za deljenje.
// `path` je adresa bez jezika, npr. "/o-meni" ("" za početnu).
export function pageMeta(lang: string, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { sr: `/sr${path}`, en: `/en${path}`, "x-default": `/sr${path}` },
    },
    openGraph: {
      type: "website",
      siteName: "Kika Rajić Studio",
      title,
      description,
      url: `/${lang}${path}`,
      locale: lang === "en" ? "en_US" : "sr_RS",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Kika Rajić Studio" }],
    },
  };
}
