import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import "../globals.css";
import { isLocale, locales, person, ui } from "@/lib/content";
import { Providers } from "@/components/Providers";

const grotesk = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-grotesk", display: "swap", preload: true });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-mono", display: "swap", preload: true });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3500"), applicationName: "Lynx",
  title: { default: `${person.name} — Frontend developer`, template: `%s — ${person.name}` },
  description: "Frontend developer from Tashkent: admin panels, stores, media sites and AI product interfaces.",
  authors: [{ name: person.name, url: person.github }],
  icons: { icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='9' fill='%23c6f432'/><text x='16' y='23' font-size='20' font-family='sans-serif' font-weight='800' text-anchor='middle' fill='%230b0b0d'>L</text></svg>" },
};
export const viewport: Viewport = { themeColor: "#08080a" };
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }
export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const theme = (await cookies()).get("theme")?.value === "light" ? "light" : "dark";
  return (<html lang={locale} className={`${grotesk.variable} ${mono.variable}`} data-theme={theme} suppressHydrationWarning><body suppressHydrationWarning><a href="#main" className="skip no-print">{ui.skip[locale]}</a><Providers>{children}</Providers></body></html>);
}
