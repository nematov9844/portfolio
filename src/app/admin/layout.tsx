import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { online } from "@/lib/content";
import "../globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-grotesk", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-mono", display: "swap" });
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const viewport: Viewport = { themeColor: "#08080a" };
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (online) notFound();
  const theme = (await cookies()).get("theme")?.value === "light" ? "light" : "dark";
  return (<html lang="en" className={`${grotesk.variable} ${mono.variable}`} data-theme={theme} suppressHydrationWarning><body suppressHydrationWarning>{children}</body></html>);
}
