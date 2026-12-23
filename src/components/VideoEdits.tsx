"use client";
import { Reveal } from "./Reveal";
import { t, ui, videos, type Locale } from "@/lib/content";

type V = (typeof videos)[number];
const sec = (x: number) => `${x.toFixed(1)} s`;

function Clip({ c, locale }: { c: V["clips"][number]; locale: Locale }) {
  const k = ui.video, a = (c.from / c.dur) * 100, w = ((c.to - c.from) / c.dur) * 100;
  return (
    <figure className="card overflow-hidden">
      <video src={`/video/clips/${c.file}.mp4`} poster={`/video/clips/${c.file}.jpg`} controls muted loop playsInline preload="none" width={c.w} height={c.h} style={{ aspectRatio: `${c.w} / ${c.h}` }} className="block w-full bg-black" aria-label={`Mixkit #${c.id}`} />
      <figcaption className="p-4">
        <div className="flex items-baseline justify-between gap-3"><p className="mono !text-[0.68rem]">{k.scene[locale]} {c.scene} · Mixkit #{c.id}</p><p className="mono !text-[0.68rem]">{c.w}×{c.h} · {sec(c.dur)}</p></div>
        <div className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-sunken" role="img" aria-label={`${k.used[locale]}: ${sec(c.from)}–${sec(c.to)}`}><span className="absolute inset-y-0 rounded-full bg-[#4f8cff]" style={{ left: `${a}%`, width: `${w}%` }} /></div>
        <p className="mt-2 text-sm text-muted">{k.used[locale]}: <span className="text-ink">{sec(c.from)} → {sec(c.to)}</span> · {k.unused[locale]}</p>
      </figcaption>
    </figure>);
}

function Entry({ v, locale }: { v: V; locale: Locale }) {
  const k = ui.video;
  return (
    <div>
      <p className="mono">{v.kind[locale]}</p>
      <h3 className="display mt-3 text-4xl md:text-6xl">{v.title[locale]}</h3>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{v.desc[locale]}</p>

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-14">
        <div className="order-2 lg:order-1">
          <h4 className="display text-2xl md:text-3xl">{k.originals[locale]}</h4>
          <p className="mt-2 max-w-xl text-muted">{k.originalsSub[locale]}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">{v.clips.map((c) => <Clip key={c.file} c={c} locale={locale} />)}</div>
        </div>
        <aside className="order-1 mx-auto w-full max-w-[20rem] lg:sticky lg:top-24 lg:order-2 lg:max-w-none">
          <h4 className="display text-2xl md:text-3xl">{k.after[locale]}</h4>
          <video src={v.after} poster={v.afterImg} controls playsInline preload="metadata" width={720} height={1280} className="mt-4 block aspect-[9/16] w-full rounded-2xl border border-line bg-black" aria-label={`${v.title[locale]} — ${k.after[locale]}`} />
        </aside>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <h4 className="mono">{k.did[locale]}</h4>
          <dl className="mt-3 divide-y divide-line border-y border-line">{v.did.map((d) => (
            <div key={d.k.en} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4"><dt className="mono !text-[0.7rem]">{d.k[locale]}</dt><dd className="leading-relaxed">{d.v[locale]}</dd></div>))}</dl>
        </div>
        <div>
          <h4 className="mono">{k.tools[locale]}</h4>
          <div className="mt-3 flex flex-wrap gap-2">{v.tools.map((x) => <span key={x} className="chip">{x}</span>)}</div>
          <h4 className="mono mt-8">{k.source[locale]}</h4>
          <p className="mt-3 leading-relaxed text-muted">{v.credit[locale]}</p>
        </div>
      </div>
    </div>);
}

export function VideoEdits({ locale }: { locale: Locale }) {
  const s = t.sections.video;
  return (
    <section id="video" className="scroll-mt-20 border-y border-line bg-surface/40 py-24 md:py-32"><div className="container-x">
      <Reveal className="mb-12 max-w-3xl md:mb-16"><p className="mono mb-4">{s.eyebrow[locale]}</p><h2 className="display text-4xl md:text-6xl">{s.title[locale]}</h2><p className="mt-5 text-lg leading-relaxed text-muted">{s.sub[locale]}</p></Reveal>
      <div className="space-y-24">{videos.map((v) => <Entry key={v.slug} v={v} locale={locale} />)}</div>
    </div></section>);
}
