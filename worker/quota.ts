import type { Env } from "./env";

export type QuotaResult = "ok" | "visitor-limit" | "daily-limit";

/** The storage calls the quota needs. Lets tests use a plain Map. */
export interface CounterStore {
  get(key: string): number | undefined;
  put(key: string, value: number): void;
}

/** Images and questions are counted separately. */
export type Kind = "image" | "question";

const keys = (kind: Kind, visitor: string) => [`${kind}:${visitor}`, `${kind}:total`] as const;

/** Counts one use against the visitor and the whole site, unless either is full. */
export function reserve(
  store: CounterStore,
  kind: Kind,
  visitor: string,
  perVisitor: number,
  perDay: number
): QuotaResult {
  const [mine, everyone] = keys(kind, visitor);
  const used = store.get(mine) ?? 0;
  const total = store.get(everyone) ?? 0;
  if (used >= perVisitor) return "visitor-limit";
  if (total >= perDay) return "daily-limit";
  store.put(mine, used + 1);
  store.put(everyone, total + 1);
  return "ok";
}

/** Gives the use back when the AI failed. */
export function release(store: CounterStore, kind: Kind, visitor: string): void {
  for (const key of keys(kind, visitor)) {
    store.put(key, Math.max(0, (store.get(key) ?? 0) - 1));
  }
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** The UTC day, because Cloudflare's free AI allowance resets at 00:00 UTC. */
export const utcDay = (now = Date.now()) => new Date(now).toISOString().slice(0, 10);

/** A hash that changes every day, so the counter doesn't store plain IP addresses. */
export async function visitorId(ip: string, day: string): Promise<string> {
  const bytes = new TextEncoder().encode(`${day}:${ip}`);
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return Array.from(hash.slice(0, 12), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Used by the Durable Object in index.ts, one object per UTC day. */
export function sqlStore(sql: SqlStorage): CounterStore {
  sql.exec("CREATE TABLE IF NOT EXISTS counts (key TEXT PRIMARY KEY, n INTEGER NOT NULL)");
  return {
    get: (key) =>
      sql.exec<{ n: number }>("SELECT n FROM counts WHERE key = ?", key).toArray()[0]?.n,
    put: (key, value) => {
      sql.exec(
        "INSERT INTO counts (key, n) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET n = excluded.n",
        key,
        value
      );
    },
  };
}

export const cleanupTime = (now = Date.now()) => now + 2 * DAY_MS;

export const quotaFor = (env: Env, day: string) => env.QUOTA.get(env.QUOTA.idFromName(day));
