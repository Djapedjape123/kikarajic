import type { Metadata } from "next";
import Reviews from "@/components/Reviews";
import BrandsSection from "@/components/sections/BrandsSection";
import FAQ from "@/components/sections/FAQ";
import HeroSection from "@/components/sections/HeroSection";
import LocationSection from "@/components/sections/LocationSection";
import StatsSection from "@/components/sections/StatsSection";
import { faqs } from "@/lib/faq";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { translations } from "@/lib/translations";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[lang === "en" ? "EN" : "SR"];
  // absolute: bez "| Kika Rajić" dodatka, naslov početne je već pun
  return { ...pageMeta(lang, "", t.seo.homeTitle, t.seo.home), title: { absolute: t.seo.homeTitle } };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const L = lang === "en" ? "EN" : "SR";
  const t = translations[L];

  // Podaci za Google (salon na mapi + pitanja u rezultatima pretrage). Ide kao gotov HTML, bez JS-a.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BeautySalon",
      name: "Kika Rajić Studio",
      url: `${SITE_URL}/${lang}`,
      image: `${SITE_URL}/icon.png`,
      description: t.seo.home,
      telephone: "+381601944713",
      email: "rajickristina.ns@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Bore Prodanovića 1A",
        addressLocality: "Novi Sad",
        addressCountry: "RS",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      sameAs: ["https://www.instagram.com/kikarajic/", "https://www.tiktok.com/@kikarajic24"],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: L === "EN" ? f.questionEN : f.questionSR,
        acceptedAnswer: { "@type": "Answer", text: L === "EN" ? f.answerEN : f.answerSR },
      })),
    },
  ];

  return (
    // Glavni omotač stranice, stavio sam našu krem boju pozadine
    <main className="flex flex-col min-h-screen bg-[#FAF7F2]">
      <script
        type="application/ld+json"
        // "<" -> < da tekst iz podataka ne može da zatvori <script>
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* hero ima samo logo (sliku), pa naslov za Google i čitače ekrana ide skriven */}
      <h1 className="sr-only">{t.seo.homeTitle}</h1>

      <HeroSection />
      <StatsSection />
      <BrandsSection />

      <LocationSection/>
      <Reviews />

      <FAQ />

    </main>
  );
}
