import { person, t, ui, type Locale } from "@/lib/content";
export function Footer({ locale }: { locale: Locale }) {
  return (<footer className="no-print border-t border-line"><div className="container-x flex flex-col justify-between gap-3 py-8 text-sm text-muted md:flex-row md:items-center"><span>© 2026 {person.name}</span>
    <nav aria-label="Footer" className="flex gap-5"><a href={`/${locale}/cv`} className="ulink hover:text-ink">{ui.cv.title[locale]}</a><a href={person.github} target="_blank" rel="noreferrer" className="ulink hover:text-ink">GitHub</a><a href={person.telegram} target="_blank" rel="noreferrer" className="ulink hover:text-ink">Telegram</a><a href={`mailto:${person.email}`} className="ulink hover:text-ink">Email</a></nav>
    <span>{t.footer.built[locale]}</span></div></footer>);
}
