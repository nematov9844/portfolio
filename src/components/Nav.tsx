"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { t, ui, locales, type Locale } from "@/lib/content";

export function Nav({ locale }: { locale: Locale }) {
  const path = usePathname(); const [solid, setSolid] = useState(false); const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [open, setOpen] = useState(false); const [active, setActive] = useState("");
  const home = path === `/${locale}`;
  useEffect(() => { setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark"); const f = () => setSolid(window.scrollY > 20); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => {
    if (!home) return;
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) setActive(e.target.id); }, { rootMargin: "-45% 0px -50% 0px" });
    ["work", "video", "ai", "about", "contact"].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [home]);
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [open]);
  const toggle = () => { const n = theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = n; document.cookie = `theme=${n}; path=/; max-age=31536000; samesite=lax`; setTheme(n); };
  const swap = (l: Locale) => { const p = path.split("/"); p[1] = l; return p.join("/") || `/${l}`; };
  const remember = (l: Locale) => { document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`; };
  const links: [string, string, string][] = [[t.nav.work[locale], `/${locale}#work`, "work"], [t.nav.video[locale], `/${locale}#video`, "video"], [t.nav.ai[locale], `/${locale}#ai`, "ai"], [t.nav.about[locale], `/${locale}#about`, "about"], [t.nav.contact[locale], `/${locale}#contact`, "contact"], [t.nav.cv[locale], `/${locale}/cv`, "cv"]];
  const cur = (id: string) => (id === "cv" ? path.endsWith("/cv") : active === id);
  return (
    <header className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid || open ? "border-b border-line bg-bg/85 backdrop-blur-xl" : "border-b border-transparent"}`}>
      <div className="container-x flex h-16 items-center justify-between">
        <a href={`/${locale}`} className="flex items-center gap-2.5 text-lg font-bold tracking-tight"><span className="grid h-8 w-8 place-items-center rounded-[0.6rem] bg-accent text-sm font-extrabold text-accent-ink">L</span>Lynx</a>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">{links.map(([l, h, id]) => <a key={id} href={h} aria-current={cur(id) ? "true" : undefined} className={`rounded-full px-4 py-2 text-sm transition hover:bg-sunken hover:text-ink ${cur(id) ? "bg-sunken text-ink" : "text-muted"}`}>{l}</a>)}</nav>
        <div className="flex items-center gap-1">
          <div role="group" aria-label={ui.lang[locale]} className="flex items-center">{locales.map((l) => <a key={l} href={swap(l)} hrefLang={l} lang={l} onClick={() => remember(l)} aria-current={l === locale ? "true" : undefined} className={`rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition ${l === locale ? "bg-ink text-bg" : "text-muted hover:text-ink"}`}>{l}</a>)}</div>
          <button onClick={toggle} aria-label={ui.theme[locale]} className="rounded-full p-2.5 text-muted transition hover:bg-sunken hover:text-ink">{theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}</button>
          <button onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mnav" aria-label={ui.menu[locale]} className="rounded-full p-2.5 text-muted transition hover:bg-sunken hover:text-ink md:hidden">{open ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
      </div>
      {open && <nav id="mnav" aria-label="Mobile" className="container-x flex flex-col gap-1 pb-5 md:hidden">{links.map(([l, h, id]) => <a key={id} href={h} onClick={() => setOpen(false)} aria-current={cur(id) ? "true" : undefined} className="rounded-2xl px-4 py-3.5 text-lg font-medium transition hover:bg-sunken">{l}</a>)}</nav>}
    </header>
  );
}
