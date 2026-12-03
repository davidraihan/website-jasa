const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_ENTRIES = 10_000;
const hits = new Map<string, { count: number; resetAt: number }>();

export function isRateLimited(key: string, now = Date.now(), maxRequests = MAX_REQUESTS): boolean {
  if (hits.size >= MAX_ENTRIES) {
    for (const [k, v] of hits) {
      if (v.resetAt <= now) hits.delete(k);
    }
    while (hits.size >= MAX_ENTRIES) {
      const oldestKey = hits.keys().next().value;
      if (oldestKey === undefined) break;
      hits.delete(oldestKey);
    }
  }
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > maxRequests;
}

export function enforceRateLimit(key: string, maxRequests = MAX_REQUESTS): Response | null {
  if (!isRateLimited(key, Date.now(), maxRequests)) return null;
  return Response.json(
    { ok: false, message: 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.' },
    { status: 429 },
  );
}

export function resetRateLimitStore(): void {
  hits.clear();
}
