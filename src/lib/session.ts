import "server-only";
import { createHmac, timingSafeEqual, createHash } from "node:crypto";
import { cookies, headers } from "next/headers";

const NAME = "portfolio_admin";
const secret = () => process.env.SESSION_SECRET || "dev-secret-change-me-please-32chars!!";
const b64 = (s: string) => Buffer.from(s).toString("base64url");
const sign = (body: string) => createHmac("sha256", secret()).update(body).digest("base64url");
const safeEq = (a: string, b: string) => { const x = createHash("sha256").update(a).digest(), y = createHash("sha256").update(b).digest(); return timingSafeEqual(x, y); };

export function makeToken(days = 7) { const body = b64(JSON.stringify({ role: "admin", exp: Date.now() + days * 86_400_000 })); return `${body}.${sign(body)}`; }
export function verifyToken(t: string | undefined): boolean {
  if (!t) return false; const [body, sig] = t.split("."); if (!body || !sig) return false;
  if (!safeEq(sig, sign(body))) return false;
  try { const p = JSON.parse(Buffer.from(body, "base64url").toString()); return p.role === "admin" && typeof p.exp === "number" && p.exp > Date.now(); } catch { return false; }
}

/** Visitor key: hashed IP (never stored raw). */
export async function visitorKey(): Promise<string> {
  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "local").trim();
  return createHash("sha256").update(secret() + ip).digest("hex").slice(0, 32);
}

const g = globalThis as unknown as { __loginFails?: Map<string, { n: number; t: number }> };
const fails = () => (g.__loginFails ??= new Map());

export async function loginAdmin(password: string): Promise<"ok" | "bad" | "locked"> {
  const key = await visitorKey(); const f = fails().get(key); const now = Date.now();
  if (f && now - f.t < 10 * 60_000 && f.n >= 5) return "locked";
  if (!safeEq(password, process.env.ADMIN_PASSWORD || "admin123")) { fails().set(key, { n: f && now - f.t < 10 * 60_000 ? f.n + 1 : 1, t: now }); return "bad"; }
  fails().delete(key);
  (await cookies()).set(NAME, makeToken(), { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7, secure: (process.env.SITE_URL ?? "").startsWith("https:") });
  return "ok";
}
export async function logoutAdmin() { (await cookies()).delete(NAME); }
export async function isAdmin() { return verifyToken((await cookies()).get(NAME)?.value); }
