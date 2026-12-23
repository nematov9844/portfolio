"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { Img } from "./Img";
import { t, person, type Locale } from "@/lib/content";

export function Hero({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null); const ease = [0.22, 1, 0.36, 1] as const;
  const move = (e: React.MouseEvent) => { const r = ref.current?.getBoundingClientRect(); if (!r || !ref.current) return; ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`); ref.current.style.setProperty("--my", `${e.clientY - r.top}px`); };
  return (
    <section id="top" ref={ref} onMouseMove={move} className="grain relative overflow-hidden pt-32 md:pt-44" style={{ ["--mx" as string]: "70%", ["--my" as string]: "30%" }}>
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(520px circle at var(--mx) var(--my), color-mix(in srgb, var(--glow) 22%, transparent), transparent 70%)" }} />
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(var(--ink) 1px, transparent 1px), linear-gradient(90deg, var(--ink) 1px, transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(ellipse at 50% 30%, black, transparent 70%)" }} />
      <div className="container-x relative grid items-center gap-12 pb-20 md:pb-28 lg:grid-cols-[1.25fr_1fr]"><div>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="mb-8 flex flex-wrap items-center gap-3">
          <span className="mono">{t.hero.eyebrow[locale]}</span>
          <span className="flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs font-medium backdrop-blur"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-accent" /></span>{t.hero.open[locale]}</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.08, ease }} className="display max-w-5xl text-[clamp(2.7rem,6.6vw,6.4rem)]">{t.hero.title[locale]}</motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.22, ease }} className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{t.hero.sub[locale]}</motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.32, ease }} className="mt-10 flex flex-wrap gap-3">
          <a href="#work" className="btn btn-accent group">{t.hero.cta[locale]}<ArrowDown size={16} className="transition group-hover:translate-y-0.5" /></a>
          <a href={`mailto:${person.email}`} className="btn btn-ghost"><Mail size={16} />{t.hero.cta2[locale]}</a>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: 0.25, ease }} className="relative mx-auto w-full max-w-md lg:max-w-none">
        <div className="pointer-events-none absolute -inset-6 rounded-[2rem] opacity-60 blur-3xl" style={{ background: "radial-gradient(60% 60% at 70% 55%, color-mix(in srgb, #6d4cff 55%, transparent), transparent 70%)" }} />
        <div className="relative overflow-hidden rounded-3xl border border-line shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)]">
          <Img src="/img/lynx.webp" alt={`${person.name} (${person.handle})`} priority className="aspect-[4/5] w-full object-cover object-[70%_50%]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-line bg-black/60 px-3.5 py-1.5 text-xs font-medium backdrop-blur">{person.name}</span>
            <a href={person.github} target="_blank" rel="noopener noreferrer" className="mono rounded-full border border-line bg-black/60 px-3.5 py-1.5 !text-[0.7rem] backdrop-blur transition hover:border-accent">github.com/nematov9844</a>
          </div>
        </div>
      </motion.div>
      </div>
    </section>
  );
}
