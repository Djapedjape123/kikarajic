import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import AboutPageClient from "@/components/about/AboutPageClient";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import { luxurious } from "@/lib/fonts";
import { translations } from "@/lib/translations";

// Providni PNG (bez crne pozadine), Wezoree priznanje
const WEZOREE_BADGE =
    "https://res.cloudinary.com/duomot4hp/image/upload/v1796158099/WhatsApp_Image_2026-12-01_at_19.18.37_mq3dzx.png";

export async function generateMetadata({ params }: PageProps<"/[lang]/o-meni">): Promise<Metadata> {
    const { lang } = await params;
    const t = translations[lang === "en" ? "EN" : "SR"];

    return pageMeta(lang, "/o-meni", `${t.nav.about} | Kika Rajić`, t.about.p1);
}

// Server komponenta: tekst stiže kao gotov HTML (nije u JS-u), jezik se čita iz adrese (/sr ili /en).
// Slajder, lightbox i animacija pojavljivanja teksta su u components/about/AboutPageClient.tsx.
export default async function AboutPage({ params }: PageProps<"/[lang]/o-meni">) {
    const { lang } = await params;
    const t = translations[lang === "en" ? "EN" : "SR"];

    return (
        <AboutPageClient clickLabel={t.about.klikni}>
            <span data-about-reveal className="text-[#bc1888] font-bold uppercase tracking-[0.25em] text-xs sm:text-sm mb-3 block">
                {t.about.badge}
            </span>

            {/* Telefon: značka ispod imena; od sm naviše pored imena (ime se po potrebi prelomi u dva reda) */}
            <div className="mb-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
                <h1 data-about-reveal className="text-4xl sm:text-5xl md:text-6xl font-serif text-stone-800 leading-tight">
                    {t.about.title} <span className={`${luxurious.className} text-5xl sm:text-6xl md:text-7xl text-[#bc1888] inline-block`}>Kika Rajić</span>
                </h1>
                {/* eslint-disable-next-line @next/next/no-img-element -- slike optimizuje Cloudinary, isto kao na ostatku sajta */}
                <img
                    data-about-reveal
                    src={optimizeCloudinaryUrl(WEZOREE_BADGE, 320)}
                    alt="Wezoree Featured Wedding 2026"
                    width={160}
                    height={160}
                    className="h-28 w-28 shrink-0 drop-shadow-lg sm:h-36 sm:w-36 lg:h-40 lg:w-40"
                />
            </div>

            <div className="space-y-5 text-stone-700 text-base sm:text-lg leading-relaxed font-light">
                <p data-about-reveal>{t.about.p1}</p>
                <p data-about-reveal>{t.about.p2}</p>
                <p data-about-reveal>{t.about.p3}</p>
                <p data-about-reveal>{t.about.p4}</p>
            </div>

            <div data-about-reveal className="mt-8 p-6 rounded-2xl bg-white/70 border-l-4 border-[#800020] shadow-sm backdrop-blur-sm">
                <p className="italic text-stone-800 font-serif text-xl">
                    &ldquo;{t.about.quote}&rdquo;
                </p>
            </div>

            <Link
                data-about-reveal
                href={`/${lang}/edukacije/skola-sminkanja`}
                className="mt-7 self-start rounded-full bg-[#800020] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#800020]/20 transition-transform hover:-translate-y-1 hover:bg-[#6b0019]"
            >
                {t.nav.educations}
            </Link>
        </AboutPageClient>
    );
}
