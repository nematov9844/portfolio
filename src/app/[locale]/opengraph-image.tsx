import { ImageResponse } from "next/og";
export const alt = "Ro‘zimuhammad Ne‘matov — Frontend developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse((
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#08080a", color: "#f3f1ec" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}><div style={{ width: 60, height: 60, borderRadius: 16, background: "#c6f432", color: "#0b0b0d", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, fontWeight: 800 }}>L</div><div style={{ fontSize: 40, fontWeight: 700 }}>Lynx</div></div>
      <div style={{ display: "flex", flexDirection: "column" }}><div style={{ fontSize: 100, lineHeight: 1, letterSpacing: -4, fontWeight: 600 }}>Interfaces that look</div><div style={{ fontSize: 100, lineHeight: 1, letterSpacing: -4, fontWeight: 600, color: "#c6f432" }}>sharp and work.</div></div>
      <div style={{ fontSize: 28, color: "#8d8c97" }}>Frontend developer · Tashkent · Next.js · TypeScript</div>
    </div>), size);
}
