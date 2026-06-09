/**
 * ARCHIVED — API-FOOTBALL HTTP client + Cloudflare KV cache layer.
 *
 * Archived during the Football Intelligence Platform pivot (May 2026).
 * Reason: API-FOOTBALL free tier blocks reliable 2026 season data.
 *         The app now uses Cloudflare D1 with curated seed data instead.
 *
 * TO REACTIVATE: Move back to src/lib/api-football.ts, restore imports
 *                in data.functions.ts, and set LIVE_MODE = true.
 */

import { WC_SEASON_FALLBACK, WC_SEASON_PREFERRED } from "./wc.constants";

const BASE = "https://v3.football.api-sports.io";
const REQUEST_TIMEOUT_MS = 8_000;

/** Dev-only fallback when KV binding is unavailable (e.g. misconfigured wrangler). */
const memoryCache = new Map<string, { expiresAt: number; value: unknown }>();

type ApiSportsEnvelope<T> = {
  errors?: Record<string, string>;
  response: T;
};

function getKv(): KVNamespace | null {
  try {
    const cfEnv = (globalThis as unknown as { env?: Env }).env;
    const cache = cfEnv?.WC_CACHE;
    return cache ?? null;
  } catch {
    return null;
  }
}

function readPreferredSeason() {
  const seasonEnv = process.env.API_FOOTBALL_WC_SEASON?.trim();
  if (seasonEnv) return Number(seasonEnv);
  return WC_SEASON_PREFERRED;
}

export interface ApiState {
  currentSeason: number;
  keyIndex: number;
}

export function createApiState(): ApiState {
  return {
    currentSeason: readPreferredSeason(),
    keyIndex: 0,
  };
}

function isSeasonPlanError(message: string) {
  return /plan|Free plans|season/i.test(message);
}

function isRateLimitError(message: string) {
  return /429|rate limit|too many requests/i.test(message);
}

/** Append league + season for World Cup requests. */
export function wcQuery(params: Record<string, string>, state: ApiState) {
  const qs = new URLSearchParams({ league: "1", season: String(state.currentSeason), ...params });
  return qs.toString();
}

export async function apiFootball<T>(state: ApiState, path: string, retryCount = 0): Promise<T> {
  const cfEnv = (globalThis as unknown as { env?: Env }).env;
  const keyString =
    cfEnv?.API_FOOTBALL_KEY?.trim() ??
    process.env.API_FOOTBALL_KEY?.trim();
  // console.log("KEY FOUND =", !!keyString);

  if (!keyString || keyString === "YOUR_API_KEY_HERE") {
    throw new Error(
      "API_FOOTBALL_KEY is not configured. In `.dev.vars` set API_FOOTBALL_KEY=your_key and restart `npm run dev`.",
    );
  }

  const keys = keyString.split(",").map((k) => k.trim()).filter(Boolean);
  if (keys.length === 0) {
    throw new Error("API_FOOTBALL_KEY is empty.");
  }

  if (state.keyIndex >= keys.length) {
    state.keyIndex = 0;
  }

  const key = keys[state.keyIndex];

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const res = await fetch(`${BASE}${path}`, {
    headers: { "x-apisports-key": key },
    signal: controller.signal,
  }).finally(() => clearTimeout(timeout));

  const body = (await res.json()) as ApiSportsEnvelope<T>;

  const hasRequestsError = body.errors && body.errors.requests;
  if (res.status === 429 || hasRequestsError) {
    if (retryCount < keys.length - 1) {
      state.keyIndex = (state.keyIndex + 1) % keys.length;
      return apiFootball<T>(state, path, retryCount + 1);
    }
  }

  if (res.status === 429) {
    throw new Error(`API-FOOTBALL 429: rate limit — ${JSON.stringify(body.errors ?? {})}`);
  }

  if (!res.ok) {
    throw new Error(`API-FOOTBALL HTTP ${res.status}: ${JSON.stringify(body.errors ?? body)}`);
  }

  if (body.errors && Object.keys(body.errors).length > 0) {
    throw new Error(`API-FOOTBALL: ${JSON.stringify(body.errors)}`);
  }

  return body.response;
}

async function readCache<T>(cacheKey: string, kv: KVNamespace | null): Promise<T | null> {
  if (kv) {
    const hit = await kv.get(cacheKey, "json");
    if (hit != null) return hit as T;
    return null;
  }
  const hit = memoryCache.get(cacheKey);
  if (hit && hit.expiresAt > Date.now()) return hit.value as T;
  return null;
}

async function writeCache<T>(
  cacheKey: string,
  value: T,
  ttlMs: number,
  kv: KVNamespace | null,
): Promise<void> {
  const ttlSec = Math.max(60, Math.floor(ttlMs / 1000));
  if (kv) {
    await kv.put(cacheKey, JSON.stringify(value), { expirationTtl: ttlSec });
    return;
  }
  memoryCache.set(cacheKey, { expiresAt: Date.now() + ttlMs, value });
}

export async function apiFootballCached<T>(state: ApiState, path: string, ttlMs: number): Promise<T> {
  const kv = getKv();
  const cacheKey = path;

  const cached = await readCache<T>(cacheKey, kv);
  if (cached != null) return cached;

  try {
    const value = await apiFootball<T>(state, path);
    await writeCache(cacheKey, value, ttlMs, kv);
    return value;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const preferred = readPreferredSeason();

    if (
      isSeasonPlanError(message) &&
      state.currentSeason === preferred &&
      preferred !== WC_SEASON_FALLBACK &&
      path.includes(`season=${preferred}`)
    ) {
      state.currentSeason = WC_SEASON_FALLBACK;
      const fallbackPath = path.replaceAll(`season=${preferred}`, `season=${WC_SEASON_FALLBACK}`);
      const fallbackKey = fallbackPath;

      const fallbackCached = await readCache<T>(fallbackKey, kv);
      if (fallbackCached != null) return fallbackCached;

      const value = await apiFootball<T>(state, fallbackPath);
      await writeCache(fallbackKey, value, ttlMs, kv);
      return value;
    }

    if (isRateLimitError(message)) {
      const stale = await readCache<T>(cacheKey, kv);
      if (stale != null) return stale;
    }

    throw err;
  }
}
