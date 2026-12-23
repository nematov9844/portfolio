"use client";
import { useActionState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { sendMessage, type FormState } from "@/app/actions";
import { ui, type Locale } from "@/lib/content";

export function ContactForm({ locale }: { locale: Locale }) {
  const f = ui.form; const [s, action, pending] = useActionState<FormState, FormData>(sendMessage, { status: "idle" });
  if (s.status === "ok") return (<div role="status" className="grid place-items-center rounded-3xl border border-accent-ink/20 p-8 text-center"><div><CheckCircle2 size={34} className="mx-auto mb-4" /><p className="text-lg font-medium">{f.ok[locale]}</p></div></div>);
  return (
    <form action={action} className="space-y-4" aria-label={f.title[locale]}>
      <input type="hidden" name="locale" value={locale} />
      {/* honeypot: hidden from people and assistive tech, bots fill it */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="block"><span className="mono !text-accent-ink/70">{f.name[locale]}</span><input name="name" required maxLength={100} autoComplete="name" className="field mt-2" /></label>
      <label className="block"><span className="mono !text-accent-ink/70">{f.email[locale]}</span><input name="email" type="email" required maxLength={200} autoComplete="email" className="field mt-2" /></label>
      <label className="block"><span className="mono !text-accent-ink/70">{f.message[locale]}</span><textarea name="message" required minLength={10} maxLength={4000} rows={5} className="field mt-2 resize-y" /></label>
      {s.status === "error" && s.error && <p role="alert" className="rounded-xl border border-accent-ink/30 px-4 py-3 text-sm font-medium">{f.errors[s.error][locale]}</p>}
      <button disabled={pending} className="btn bg-bg text-ink hover:opacity-90 disabled:opacity-60"><Send size={16} />{pending ? f.sending[locale] : f.send[locale]}</button>
    </form>
  );
}
