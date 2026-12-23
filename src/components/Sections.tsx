"use client";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, Phone, Send, MapPin, Lock, Languages, FileText, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";
import { Img } from "./Img";
import { ContactForm } from "./ContactForm";
import { t, ui, person, demos, work, ai, stack, cases, online, type Locale } from "@/lib/content";

const Github = ({ size = 17 }: { size?: number }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z" /></svg>);

function Head({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (<Reveal className="mb-12 max-w-3xl md:mb-16"><p className="mono mb-4">{eyebrow}</p><h2 className="display text-4xl md:text-6xl">{title}</h2>{sub && <p className="mt-5 text-lg leading-relaxed text-muted">{sub}</p>}</Reveal>);
}

export function Stats({ locale }: { locale: Locale }) {
  return (
    <section aria-label={ui.stats.eyebrow[locale]} className="border-y border-line"><div className="container-x">
      <dl className="grid grid-cols-2 divide-line md:grid-cols-5 md:divide-x">{ui.stats.items.map((s, i) => (
        <Reveal key={s.l.en} delay={i * 0.05} className={`py-8 md:px-6 md:first:pl-0 ${i < 4 ? "border-b border-line md:border-b-0" : ""} ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}><dt className="display text-5xl md:text-6xl">{s.n}</dt><dd className="mono mt-3 !text-[0.68rem] leading-snug">{s.l[locale]}</dd></Reveal>))}</dl>
    </div></section>
  );
}

export function Demos({ locale }: { locale: Locale }) {
  const s = t.sections.demos;
  return (
    <section id="work" className="container-x scroll-mt-20 py-24 md:py-32">
      <Head eyebrow={s.eyebrow[locale]} title={s.title[locale]} sub={s.sub[locale]} />
      <div className="grid gap-5 md:grid-cols-2">
        {demos.map((d, i) => (
          <Reveal key={d.key} delay={(i % 2) * 0.08}>
            <article className="card group overflow-hidden transition duration-500 hover:-translate-y-1.5 hover:border-ink/40">
              {d.url ? (<a href={d.url} target="_blank" rel="noreferrer" className="skel relative block overflow-hidden" aria-label={`${d.name} — ${t.labels.live[locale]}`}>
                <Img src={d.img} alt={`${d.name} screenshot`} className="aspect-[16/8.2] w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
                <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-bg/90 opacity-0 backdrop-blur transition group-hover:opacity-100"><ArrowUpRight size={18} /></span>
              </a>) : (<div className="skel relative block overflow-hidden">
                <Img src={d.img} alt={`${d.name} screenshot`} className="aspect-[16/8.2] w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
              </div>)}
              <div className="p-6 md:p-8">
                <div className="flex items-baseline justify-between gap-4"><h3 className="display text-3xl">{d.name}</h3><span className="mono">0{i + 1}</span></div>
                <p className="mt-3 leading-relaxed text-muted">{d.desc[locale]}</p>
                <div className="mt-5 flex flex-wrap gap-2">{d.tags.map((x) => <span key={x} className="chip">{x}</span>)}</div>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
                  {d.url ? <a href={d.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">{t.labels.live[locale]}<ArrowUpRight size={14} /></a> : <span className="chip">{t.labels.soon[locale]}</span>}
                  <a href={`/${locale}/work/${d.slug}`} className="inline-flex items-center gap-1.5 text-muted underline-offset-4 hover:text-ink hover:underline">{ui.case.more[locale]}<ArrowRight size={14} /></a>
                  {d.url && <a href={`${d.url}/admin`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted underline-offset-4 hover:text-ink hover:underline"><Lock size={13} />{t.labels.admin[locale]} <span className="font-normal opacity-70">({t.labels.pass[locale]}: admin123)</span></a>}
                </div>
              </div>
            </article>
          </Reveal>))}
      </div>
    </section>
  );
}

export function Work({ locale }: { locale: Locale }) {
  const s = t.sections.work;
  return (
    <section id="bismuth" className="scroll-mt-20 border-y border-line bg-surface/40 py-24 md:py-32"><div className="container-x">
      <Head eyebrow={s.eyebrow[locale]} title={s.title[locale]} sub={s.sub[locale]} />
      <div className="grid gap-5 lg:grid-cols-3">{work.map((w, i) => (
        <Reveal key={w.name} delay={i * 0.08}><article className="card group h-full overflow-hidden transition hover:-translate-y-1.5">
          <div className="skel overflow-hidden"><Img src={w.img} alt={`${w.name} screenshot`} className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]" /></div>
          <div className="p-6"><h3 className="display text-2xl">{w.name}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{w.desc[locale]}</p><div className="mt-4 flex flex-wrap gap-2">{w.tags.map((x) => <span key={x} className="chip">{x}</span>)}</div><div className="mt-5 flex items-center justify-between gap-3"><p className="mono flex items-center gap-1.5"><Lock size={11} />{t.labels.private[locale]}</p><a href={`/${locale}/work/${w.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline">{ui.case.more[locale]}<ArrowRight size={14} /></a></div></div>
        </article></Reveal>))}</div>
    </div></section>
  );
}

export function AI({ locale }: { locale: Locale }) {
  const s = t.sections.ai;
  return (
    <section id="ai" className="container-x scroll-mt-20 py-24 md:py-32">
      <Head eyebrow={s.eyebrow[locale]} title={s.title[locale]} sub={s.sub[locale]} />
      <div className="grid gap-5 md:grid-cols-2">{ai.map((a, i) => (
        <Reveal key={a.name} delay={(i % 2) * 0.08}><article className="card group relative h-full overflow-hidden transition hover:-translate-y-1.5">
          {"img" in a && a.img ? (
            <div className="grid h-72 place-items-center overflow-hidden bg-gradient-to-br from-[#1b1450] to-[#08080a] p-6"><Img src={a.img} alt={`${a.name} screenshot`} className="h-full rounded-2xl object-cover object-top shadow-2xl transition duration-700 group-hover:scale-[1.03]" /></div>
          ) : (
            <div className="relative grid h-72 place-items-center overflow-hidden" style={{ background: `radial-gradient(circle at 30% 20%, hsl(${a.hue} 80% 45% / .55), transparent 60%), linear-gradient(135deg, hsl(${a.hue} 50% 14%), #08080a)` }}>
              {"sample" in a && a.sample ? (
                <div className="flex items-center gap-4 px-6"><div className="rounded-xl bg-white px-4 py-3 text-center text-[0.8rem] font-bold uppercase leading-tight text-black shadow-2xl">Eu não vou<br />desistir agora.</div><Languages size={26} className="shrink-0 text-white/70" /><div className="rounded-xl bg-white px-4 py-3 text-center text-[0.8rem] font-bold uppercase leading-tight text-black shadow-2xl">Men hozir<br />taslim bo‘lmayman.</div></div>
              ) : (a.name === "Uzbek Speech" ? (
                <div className="flex h-24 items-end gap-1.5">{Array.from({ length: 34 }).map((_, k) => <motion.span key={k} className="w-1.5 rounded-full bg-white/80" animate={{ height: [10, 30 + ((k * 37) % 56), 14] }} transition={{ repeat: Infinity, duration: 1.4 + (k % 5) * 0.2, delay: k * 0.04, ease: "easeInOut" }} />)}</div>
              ) : (<div className="flex items-center gap-4"><div className="h-52 w-[7.4rem] rounded-2xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur" /><div className="space-y-3"><div className="h-3 w-28 rounded-full bg-white/60" /><div className="h-3 w-20 rounded-full bg-white/30" /><div className="mt-6 flex gap-2"><span className="grid h-9 w-9 place-items-center rounded-full bg-white/15"><Sparkles size={15} className="text-white" /></span><span className="grid h-9 w-9 place-items-center rounded-full bg-white/15"><FileText size={15} className="text-white" /></span></div></div></div>))}
            </div>)}
          <div className="p-6 md:p-8"><h3 className="display text-3xl">{a.name}</h3><p className="mt-3 leading-relaxed text-muted">{a.desc[locale]}</p><div className="mt-5 flex flex-wrap gap-2">{a.tags.map((x) => <span key={x} className="chip">{x}</span>)}</div>{cases[a.slug] && <a href={`/${locale}/work/${a.slug}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline">{ui.case.more[locale]}<ArrowRight size={14} /></a>}</div>
        </article></Reveal>))}</div>
    </section>
  );
}

export function Stack({ locale }: { locale: Locale }) {
  return (
    <section className="border-y border-line py-14"><div className="container-x mb-8"><p className="mono">{t.sections.stack.eyebrow[locale]} · {t.sections.stack.title[locale]}</p></div>
      <div className="overflow-hidden"><div className="marquee whitespace-nowrap">{[0, 1].map((k) => <div key={k} aria-hidden={k === 1 ? "true" : undefined} className="flex shrink-0 items-center gap-12 pr-12">{stack.map((s) => <span key={s} className="display flex items-center gap-12 text-4xl text-muted md:text-6xl">{s}<span className="text-accent">✦</span></span>)}</div>)}</div></div></section>
  );
}

export function About({ locale }: { locale: Locale }) {
  const s = t.sections.about;
  return (
    <section id="about" className="container-x scroll-mt-20 py-24 md:py-32"><div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <div><Head eyebrow={s.eyebrow[locale]} title={s.title[locale]} />
        <Reveal delay={0.05}><div className="mt-10 overflow-hidden rounded-2xl border border-line"><Img src="/img/lynx.webp" alt={person.name} className="aspect-square w-full object-cover object-[58%_40%]" /></div></Reveal></div>
      <Reveal delay={0.1}><div className="space-y-6 text-lg leading-relaxed md:text-xl">{t.about.p.map((p, i) => <p key={i} className={i === 0 ? "" : "text-muted"}>{p[locale]}</p>)}</div>
        <dl className="mt-12 divide-y divide-line border-y border-line">{t.about.facts.map((f) => <div key={f.k.en} className="grid grid-cols-[9rem_1fr] gap-4 py-4 text-sm md:text-base"><dt className="mono !text-[0.7rem]">{f.k[locale]}</dt><dd className="font-medium">{f.v[locale]}</dd></div>)}</dl></Reveal>
    </div></section>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  const s = t.sections.contact;
  return (
    <section id="contact" className="container-x scroll-mt-20 pb-24 pt-8 md:pb-32">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-accent p-6 text-accent-ink md:p-16">
        <div className={online ? "grid gap-10" : "grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16"}>
          <div>
            <p className="mono !text-accent-ink/70">{s.eyebrow[locale]}</p>
            <h2 className="display mt-4 max-w-3xl text-[clamp(2.4rem,6.4vw,5.6rem)]">{s.title[locale]}</h2>
            <p className="mt-6 max-w-xl text-lg text-accent-ink/75">{s.sub[locale]}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${person.email}`} className="btn bg-bg text-ink hover:opacity-90"><Mail size={17} />{person.email}</a>
              <a href={person.github} target="_blank" rel="noreferrer" className="btn border-[1.5px] border-accent-ink/30 hover:border-accent-ink"><Github size={17} />github.com/nematov9844</a>
              <a href={person.telegram} target="_blank" rel="noreferrer" className="btn border-[1.5px] border-accent-ink/30 hover:border-accent-ink"><Send size={17} />{person.telegramHandle}</a>
              <a href={person.phoneHref} className="btn border-[1.5px] border-accent-ink/30 hover:border-accent-ink"><Phone size={17} />{person.phone}</a>
            </div>
            <p className="mt-10 flex items-center gap-2 text-sm text-accent-ink/70"><MapPin size={14} />{person.city[locale]}</p>
          </div>
          {!online && <ContactForm locale={locale} />}
        </div>
      </Reveal>
    </section>
  );
}
