import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, person, t } from "@/lib/content";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { VideoEdits } from "@/components/VideoEdits";
import { Stats, Demos, Work, AI, Stack, About, Contact } from "@/components/Sections";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; if (!isLocale(locale)) return {};
  const title = `${person.name} — ${locale === "uz" ? "Frontend dasturchi" : "Frontend developer"}`; const description = t.hero.sub[locale];
  return { title: { absolute: title }, description, alternates: { canonical: `/${locale}`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])) }, openGraph: { type: "profile", title, description, url: `/${locale}`, siteName: "Lynx" }, twitter: { card: "summary_large_image", title, description } };
}
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const ld = { "@context": "https://schema.org", "@type": "Person", name: person.name, alternateName: person.handle, jobTitle: "Frontend developer", email: person.email, telephone: person.phone, url: person.github, sameAs: [person.github], address: { "@type": "PostalAddress", addressLocality: "Tashkent", addressCountry: "UZ" }, knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Speech synthesis"] };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} /><Nav locale={locale} /><main id="main"><Hero locale={locale} /><Stats locale={locale} /><Demos locale={locale} /><Work locale={locale} /><VideoEdits locale={locale} /><AI locale={locale} /><Stack locale={locale} /><About locale={locale} /><Contact locale={locale} /></main>
    <Footer locale={locale} /></>);
}
