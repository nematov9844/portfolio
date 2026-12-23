"use server";
import { addMessage, recentCount } from "@/lib/db";
import { visitorKey } from "@/lib/session";

export type FormState = { status: "idle" | "ok" | "error"; error?: "invalid" | "email" | "rate" | "server" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function sendMessage(_prev: FormState, fd: FormData): Promise<FormState> {
  try {
    // Honeypot: bots fill the hidden field. Pretend success, store nothing.
    if (String(fd.get("website") ?? "").trim() !== "") return { status: "ok" };
    const name = String(fd.get("name") ?? "").trim(), email = String(fd.get("email") ?? "").trim(), message = String(fd.get("message") ?? "").trim();
    const locale = fd.get("locale") === "en" ? "en" : "uz";
    if (!name || name.length > 100 || message.length < 10 || message.length > 4000 || email.length > 200) return { status: "error", error: "invalid" };
    if (!EMAIL.test(email)) return { status: "error", error: "email" };
    const ipHash = await visitorKey();
    if (recentCount(ipHash, 10) >= 3 || recentCount(ipHash, 24 * 60) >= 10) return { status: "error", error: "rate" };
    addMessage({ name, email, message, locale, ipHash });
    return { status: "ok" };
  } catch { return { status: "error", error: "server" }; }
}
