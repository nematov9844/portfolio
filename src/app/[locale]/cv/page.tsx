import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, person, t, ui, demos, work, ai, stack } from "@/lib/content";
import { Nav } from "@/components/Nav";
import { PrintButton } from "@/components/PrintButton";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; if (!isLocale(locale)) return {};
  const title = `${ui.cv.title[locale]} — ${person.name}`; const description = `${person.name}: ${ui.cv.role[locale]}. ${t.hero.sub[locale]}`;
  return { title: { absolute: title }, description, alternates: { canonical: `/${locale}/cv`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}/cv`])) }, openGraph: { type: "profile", title, description, url: `/${locale}/cv`, siteName: "Lynx" }, twitter: { card: "summary_large_image", title, description } };
}

export default async function CV({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const c = ui.cv; const H = ({ children }: { children: React.ReactNode }) => <h2 className="mono mb-2 mt-6 border-b border-neutral-300 pb-1">{children}</h2>;
  return (
    <>
      <Nav locale={locale} />
      <main id="main" className="px-3 pb-16 pt-24 md:px-6">
        <div className="no-print mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-3"><a href={`/${locale}`} className="text-sm text-muted ulink hover:text-ink">← {c.back[locale]}</a><PrintButton label={c.print[locale]} /></div>
        <article className="paper">
          <header className="flex flex-wrap items-start justify-between gap-4">
            <div><h1 className="display text-[2.1rem]">{person.name}</h1><p className="mt-1 text-[1.05rem]">{c.role[locale]}</p></div>
            <ul className="text-right text-[9.5pt] leading-relaxed"><li><a href={person.phoneHref}>{person.phone}</a></li><li><a href={`mailto:${person.email}`}>{person.email}</a></li><li><a href={person.telegram}>Telegram: {person.telegramHandle}</a></li><li><a href={person.github}>github.com/nematov9844</a></li><li>{person.city[locale]}</li></ul>
          </header>
          <H>{c.summary[locale]}</H>
          <p>{t.about.p[0][locale]} {t.about.p[1][locale]}</p>
          <H>{c.experience[locale]}</H>
          <section><div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="font-semibold">Bismuth</h3><span className="mono">{c.period[locale]}</span></div>
            <ul className="mt-1 list-disc space-y-0.5 pl-5">{c.exp.map((e, i) => <li key={i}>{e[locale]}</li>)}</ul></section>
          <section className="mt-4"><div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="font-semibold">{c.maab.name}</h3><span className="mono">{c.maab.period[locale]}</span></div>
            <ul className="mt-1 list-disc space-y-0.5 pl-5">{c.maab.exp.map((e, i) => <li key={i}>{e[locale]}</li>)}</ul></section>
          <H>{c.projects[locale]}</H>
          <ul className="space-y-1">{[...demos, ...ai.filter((a) => a.slug !== "lynx-klip")].map((p) => <li key={p.name}><span className="font-semibold">{p.name}</span>: {p.desc[locale]}</li>)}</ul>
          <H>{c.skills[locale]}</H>
          <p>{stack.map((s) => <span key={s} className="pchip">{s}</span>)}</p>
          <H>{c.info[locale]}</H>
          <dl className="grid grid-cols-[7rem_1fr] gap-y-1">{t.about.facts.map((f) => <div key={f.k.en} className="contents"><dt className="mono !text-[0.68rem]">{f.k[locale]}</dt><dd>{f.v[locale]}</dd></div>)}</dl>
        </article>
      </main>
    </>
  );
}
