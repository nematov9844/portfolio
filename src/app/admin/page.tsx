import { isAdmin } from "@/lib/session";
import { listMessages } from "@/lib/db";
import { logout, remove, toggleRead } from "./actions";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function Admin() {
  if (!(await isAdmin())) return <main className="container-x"><LoginForm /></main>;
  const msgs = listMessages(); const unread = msgs.filter((m) => !m.read).length;
  return (
    <main className="container-x py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div><p className="mono">Portfolio</p><h1 className="display text-4xl">Messages <span className="text-muted">({msgs.length}{unread ? `, ${unread} new` : ""})</span></h1></div>
        <form action={logout}><button className="btn btn-ghost">Sign out</button></form>
      </div>
      {msgs.length === 0 ? <p className="card p-8 text-muted">No messages yet.</p> : (
        <ul className="space-y-4">{msgs.map((m) => (
          <li key={m.id} className={`card p-6 ${m.read ? "opacity-70" : "border-ink/40"}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold">{!m.read && <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle" aria-label="unread" />}{m.name} <a href={`mailto:${m.email}`} className="font-normal text-muted underline-offset-4 hover:underline">{m.email}</a></p>
              <p className="mono">{m.createdAt.replace("T", " ").replace("Z", " UTC")} · {m.locale}</p>
            </div>
            <p className="mt-3 whitespace-pre-wrap leading-relaxed">{m.message}</p>
            <div className="mt-4 flex gap-2">
              <form action={toggleRead}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="read" value={m.read ? "0" : "1"} /><button className="btn btn-ghost !h-9 !px-4">{m.read ? "Mark unread" : "Mark read"}</button></form>
              <form action={remove}><input type="hidden" name="id" value={m.id} /><button className="btn btn-ghost !h-9 !px-4 hover:!border-red-500 hover:text-red-500">Delete</button></form>
            </div>
          </li>))}</ul>)}
    </main>
  );
}
