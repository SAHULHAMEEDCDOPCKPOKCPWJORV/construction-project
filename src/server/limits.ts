/** Counts requests per key in a fixed window. Returns 0 when allowed, or the seconds to wait. Counts live in this server's memory, so each running server counts on its own. */
const hits = new Map<string, { n: number; until: number }>();
export function throttle(key: string, max: number, windowMs = 60_000, now = Date.now()): number {
  let h = hits.get(key); if (!h || h.until <= now) { if (hits.size > 5000) for (const [k, v] of hits) if (v.until <= now) hits.delete(k); hits.set(key, (h = { n: 0, until: now + windowMs })); }
  return ++h.n > max ? Math.max(1, Math.ceil((h.until - now) / 1000)) : 0;
}
/** Generous enough for a whole site office behind one connection; low enough to stop a script. */
export const PER_MINUTE = { all: 900, writes: 300 };
