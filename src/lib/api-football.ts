
import { env as cfEnv } from "cloudflare:workers";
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
    const cache = (cfEnv as unknown as { WC_CACHE?: KVNamespace }).WC_CACHE;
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
}

export function createApiState(): ApiState {
  return {
    currentSeason: readPreferredSeason(),
  };
}

function isSeasonPlanError(message: string) {
  return /plan|Free plans|season/i.test(message);
}



/** Append league + season for World Cup requests. */
export function wcQuery(params: Record<string, string>, state: ApiState) {
  const qs = new URLSearchParams({ league: "1", season: String(state.currentSeason), ...params });
  return qs.toString();
}

export async function apiFootball<T>(state: ApiState, path: string, retryCount = 0): Promise<T> {
  const envKeysString =
    (cfEnv as unknown as { API_FOOTBALL_KEYS?: string }).API_FOOTBALL_KEYS?.trim() ??
    process.env.API_FOOTBALL_KEYS?.trim();
    
  const fallbackKeyString =
    (cfEnv as unknown as { API_FOOTBALL_KEY?: string }).API_FOOTBALL_KEY?.trim() ??
    process.env.API_FOOTBALL_KEY?.trim();

  const keyString = envKeysString || fallbackKeyString;

  if (!keyString || keyString === "YOUR_API_KEY_HERE") {
    throw new Error(
      "API_FOOTBALL_KEY(S) is not configured. In `.dev.vars` set API_FOOTBALL_KEYS=key1,key2 and restart `npm run dev`.",
    );
  }

  const keys = keyString.split(",").map((k) => k.trim()).filter(Boolean);
  if (keys.length === 0) {
    throw new Error("API_FOOTBALL_KEY(S) is empty.");
  }

  // Randomly select one key
  const key = keys[Math.floor(Math.random() * keys.length)];

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    const res = await fetch(`${BASE}${path}`, {
      headers: { "x-apisports-key": key },
      signal: controller.signal,
    }).finally(() => clearTimeout(timeout));

    if (res.status === 429 || res.status >= 500) {
      throw new Error(`API-FOOTBALL HTTP ${res.status}`);
    }

    const body = (await res.json()) as ApiSportsEnvelope<T>;

    const hasRequestsError = body.errors && body.errors.requests;
    if (hasRequestsError) {
      throw new Error(`API-FOOTBALL rate limit: ${JSON.stringify(body.errors.requests)}`);
    }

    if (!res.ok) {
      throw new Error(`API-FOOTBALL HTTP ${res.status}: ${JSON.stringify(body.errors ?? body)}`);
    }

    if (body.errors && Object.keys(body.errors).length > 0) {
      throw new Error(`API-FOOTBALL: ${JSON.stringify(body.errors)}`);
    }

    return body.response;
  } catch (err) {
    if (retryCount < 1) {
      console.warn(`[API-Football] Request failed (try ${retryCount + 1}). Retrying with a different key... Error: ${err instanceof Error ? err.message : String(err)}`);
      return apiFootball<T>(state, path, retryCount + 1);
    }
    throw err;
  }
}

type CachePayload<T> = { value: T; expiresAt: number; __isStalePayload: true };

async function readCache<T>(cacheKey: string, kv: KVNamespace | null): Promise<{ hit: T | null; isStale: boolean }> {
  if (kv) {
    const raw = await kv.get(cacheKey, "json");
    if (raw) {
      const payload = raw as any;
      // Check if it's the new format that preserves stale data
      if (payload && payload.__isStalePayload) {
        const isStale = Date.now() > payload.expiresAt;
        return { hit: payload.value as T, isStale };
      }
      // Old format (which has relied on KV TTL, so if it exists, it's fresh by definition)
      return { hit: raw as T, isStale: false };
    }
    return { hit: null, isStale: false };
  }
  const hit = memoryCache.get(cacheKey);
  if (hit) {
    const isStale = Date.now() > hit.expiresAt;
    return { hit: hit.value as T, isStale };
  }
  return { hit: null, isStale: false };
}

async function writeCache<T>(
  cacheKey: string,
  value: T,
  ttlMs: number,
  kv: KVNamespace | null,
): Promise<void> {
  const expiresAt = Date.now() + ttlMs;
  if (kv) {
    const payload: CachePayload<T> = { value, expiresAt, __isStalePayload: true };
    // Use a long 7-day TTL so KV doesn't automatically delete the key,
    // allowing us to return stale data if the API is completely down.
    await kv.put(cacheKey, JSON.stringify(payload), { expirationTtl: 604800 });
    return;
  }
  memoryCache.set(cacheKey, { expiresAt, value });
}

export async function apiFootballCached<T>(state: ApiState, path: string, ttlMs: number, customCacheKey?: string): Promise<T> {
  const kv = getKv();
  const cacheKey = customCacheKey ?? path;

  const { hit: cached, isStale } = await readCache<T>(cacheKey, kv);
  if (cached != null && !isStale) return cached;

  try {
    const value = await apiFootball<T>(state, path);
    await writeCache(cacheKey, value, ttlMs, kv);
    return value;
  } catch (err) {
    // If we have stale data and fetch failed, gracefully return the stale cache
    if (cached != null) {
      console.warn(`[API-Football] Fetch failed for ${path}. Gracefully returning stale cache. Error: ${err instanceof Error ? err.message : String(err)}`);
      return cached;
    }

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

      const { hit: fallbackCached } = await readCache<T>(fallbackKey, kv);
      if (fallbackCached != null) return fallbackCached;

      const value = await apiFootball<T>(state, fallbackPath);
      await writeCache(fallbackKey, value, ttlMs, kv);
      return value;
    }
    throw err;
  }
}
