import { AppError } from "@/lib/errors";

const buckets = new Map<string, number[]>();

export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return "unknown";
}

/** Sliding window. `limit` hits per `windowMs` for this key. */
export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    throw new AppError("RATE_LIMITED", "Too many attempts. Please wait a moment and try again.", 429);
  }
  hits.push(now);
  buckets.set(key, hits);
}
