import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { allCases, isLocale, locales, person, ui } from "@/lib/content";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Img } from "@/components/Img";
import { Reveal } from "@/components/Reveal";

type P = { params: Promise<{ locale: string; slug: string }> };
export function generateStaticParams() { return locales.flatMap((locale) => allCases().map((c) => ({ locale, slug: c.slug }))); }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params; const c = allCases().find((x) => x.slug === slug); if (!isLocale(locale) || !c) return {};
  const title = `${c.name} — ${ui.case.more[locale]}`; const description = c.desc[locale]; const url = `/${locale}/work/${slug}`;
  return { title, description, alternates: { canonical: url, languages: Object.fromEntries(locales.map((l) => [l, `/${l}/work/${slug}`])) }, openGraph: { type: "article", title: `${c.name} — ${person.name}`, description, url, siteName: "Lynx" }, twitter: { card: "summary_large_image", title: `${c.name} — ${person.name}`, description } };
}

export default async function Case({ params }: P) {
  const { locale, slug } = await params; if (!isLocale(locale)) notFound();
  const list = allCases(); const idx = list.findIndex((x) => x.slug === slug); if (idx < 0) notFound();
  const c = list[idx], nx = list[(idx + 1) % list.length], k = ui.case; const base = process.env.SITE_URL ?? "http://localhost:3500";
  const ld = { "@context": "https://schema.org", "@type": c.kind === "demo" ? "SoftwareApplication" : "CreativeWork", name: c.name, description: c.desc[locale], inLanguage: locale, url: `${base}/${locale}/work/${slug}`, keywords: c.tags.join(", "), author: { "@type": "Person", name: person.name, url: person.github }, ...(c.kind === "demo" ? { applicationCategory: "WebApplication" } : {}) };
  const Block = ({ n, title, children }: { n: string; title: string; children: React.ReactNode }) => (
    <Reveal className="grid gap-4 border-t border-line py-10 md:grid-cols-[12rem_1fr] md:gap-12"><div><p className="mono">{n}</p><h2 className="display mt-2 text-3xl">{title}</h2></div><div className="text-lg leading-relaxed">{children}</div></Reveal>);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Nav locale={locale} />
      <main id="main" className="container-x pb-20 pt-28 md:pt-36">
        <a href={`/${locale}#work`} className="ulink inline-flex items-center gap-2 text-sm text-muted hover:text-ink"><ArrowLeft size={15} />{k.back[locale]}</a>
        <header className="mt-8 max-w-4xl"><p className="mono">{k.kind[c.kind][locale]}</p><h1 className="display mt-3 text-[clamp(3rem,9vw,7rem)]">{c.name}</h1><p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{c.desc[locale]}</p>
          <div className="mt-6 flex flex-wrap gap-2">{c.tags.map((x) => <span key={x} className="chip">{x}</span>)}</div>
          <div className="mt-8 flex flex-wrap items-center gap-4">{c.url ? <a href={c.url} target="_blank" rel="noreferrer" className="btn btn-accent">{k.visit[locale]}<ArrowUpRight size={16} /></a> : <p className="mono flex items-center gap-2"><Lock size={12} />{k.privateNote[locale]}</p>}</div></header>
        <div className="skel mt-12 overflow-hidden rounded-3xl border border-line">
          {c.img ? <Img src={c.img} alt={`${c.name} screenshot`} priority className={c.slug === "eyzer" ? "mx-auto max-h-[34rem] w-auto object-contain" : "w-full object-cover object-top"} />
            : <div className="grid aspect-[16/7] place-items-center" style={{ background: `radial-gradient(circle at 30% 20%, hsl(${c.hue ?? 265} 80% 45% / .55), transparent 60%), linear-gradient(135deg, hsl(${c.hue ?? 265} 50% 14%), #08080a)` }}><span className="display text-4xl text-white/90 md:text-6xl">{c.name}</span></div>}
        </div>
        <div className="mt-16">
          <Block n="01" title={k.problem[locale]}><p>{c.problem[locale]}</p></Block>
          <Block n="02" title={k.solution[locale]}><ul className="prose-case space-y-3">{c.solution.map((s, i) => <li key={i}>{s[locale]}</li>)}</ul></Block>
          <Block n="03" title={k.result[locale]}><ul className="prose-case space-y-3">{c.result.map((s, i) => <li key={i}>{s[locale]}</li>)}</ul>{c.kind === "demo" && <p className="mt-5 text-sm text-muted">{k.demoNote[locale]}</p>}</Block>
          <Block n="04" title={k.tech[locale]}><div className="flex flex-wrap gap-2">{c.tech.map((x) => <span key={x} className="chip">{x}</span>)}</div></Block>
        </div>
        <a href={`/${locale}/work/${nx.slug}`} className="card group mt-10 flex items-center justify-between gap-6 p-6 transition hover:-translate-y-1 md:p-10"><div><p className="mono">{k.next[locale]}</p><p className="display mt-2 text-3xl md:text-5xl">{nx.name}</p></div><ArrowRight size={32} className="shrink-0 transition group-hover:translate-x-1.5" /></a>
      </main>
      <Footer locale={locale} />
    </>
  );
}
