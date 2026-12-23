import "server-only";
import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";

export type Message = { id: number; name: string; email: string; message: string; locale: string; read: boolean; createdAt: string };

const SCHEMA = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  locale TEXT NOT NULL DEFAULT 'uz',
  ip_hash TEXT NOT NULL DEFAULT '',
  is_read INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now'))
);
CREATE INDEX IF NOT EXISTS idx_messages_ip ON messages(ip_hash, created_at);
`;

const g = globalThis as unknown as { __portfolioDb?: DatabaseSync };

export function db(): DatabaseSync {
  if (g.__portfolioDb) return g.__portfolioDb;
  const dir = path.join(process.cwd(), "data");
  fs.mkdirSync(dir, { recursive: true });
  const d = new DatabaseSync(path.join(dir, "portfolio.db"));
  d.exec("PRAGMA journal_mode = WAL;");
  d.exec(SCHEMA);
  g.__portfolioDb = d;
  return d;
}

type Row = { id: number; name: string; email: string; message: string; locale: string; is_read: number; created_at: string };
const plain = (r: Row): Message => ({ id: Number(r.id), name: String(r.name), email: String(r.email), message: String(r.message), locale: String(r.locale), read: Number(r.is_read) === 1, createdAt: String(r.created_at) });

export function addMessage(m: { name: string; email: string; message: string; locale: string; ipHash: string }) {
  db().prepare("INSERT INTO messages (name, email, message, locale, ip_hash) VALUES (?,?,?,?,?)").run(m.name, m.email, m.message, m.locale, m.ipHash);
}
/** Messages from this visitor in the last `minutes` minutes. */
export function recentCount(ipHash: string, minutes: number): number {
  const since = new Date(Date.now() - minutes * 60_000).toISOString().slice(0, 19) + "Z";
  const r = db().prepare("SELECT COUNT(*) AS c FROM messages WHERE ip_hash = ? AND created_at >= ?").get(ipHash, since) as { c: number };
  return Number(r.c);
}
export function listMessages(): Message[] {
  return (db().prepare("SELECT id,name,email,message,locale,is_read,created_at FROM messages ORDER BY id DESC").all() as Row[]).map(plain);
}
export function setRead(id: number, read: boolean) { db().prepare("UPDATE messages SET is_read = ? WHERE id = ?").run(read ? 1 : 0, id); }
export function removeMessage(id: number) { db().prepare("DELETE FROM messages WHERE id = ?").run(id); }
export function unreadCount(): number { return Number((db().prepare("SELECT COUNT(*) AS c FROM messages WHERE is_read = 0").get() as { c: number }).c); }
