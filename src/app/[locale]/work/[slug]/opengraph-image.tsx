import { ImageResponse } from "next/og";
import { allCases } from "@/lib/content";
export const alt = "Lynx — case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await params; const c = allCases().find((x) => x.slug === slug);
  const name = c?.name ?? "Lynx"; const tags = (c?.tags ?? []).filter((t) => /^[\x20-\x7e]+$/.test(t)).join("  ·  ");
  return new ImageResponse((
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#08080a", color: "#f3f1ec" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}><div style={{ width: 60, height: 60, borderRadius: 16, background: "#c6f432", color: "#0b0b0d", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, fontWeight: 800 }}>L</div><div style={{ fontSize: 36, fontWeight: 700 }}>Lynx · Case study</div></div>
      <div style={{ display: "flex", fontSize: name.length > 14 ? 96 : 140, lineHeight: 1, letterSpacing: -5, fontWeight: 700, color: "#c6f432" }}>{name}</div>
      <div style={{ display: "flex", fontSize: 30, color: "#8d8c97" }}>{tags}</div>
    </div>), size);
}
