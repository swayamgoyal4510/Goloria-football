
import { env as cfEnv } from "cloudflare:workers";
import { WC_SEASON_FALLBACK, WC_SEASON_PREFERRED } from "./wc.constants";

const BASE = "https://api.football-data.org/v4";
const REQUEST_TIMEOUT_MS = 8_000;

/** Dev-only fallback when KV binding is unavailable (e.g. misconfigured wrangler). */
const memoryCache = new Map<string, { expiresAt: number; value: unknown }>();

type ApiSportsEnvelope<T> = {
  errorCode?: number;
  message?: string;
  matches?: T;
  response?: T;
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



/** Append season for World Cup requests. */
export function wcQuery(params: Record<string, string>, state: ApiState) {
  const qs = new URLSearchParams({ season: String(state.currentSeason), ...params });
  return qs.toString();
}

export async function apiFootball<T>(state: ApiState, path: string): Promise<T> {
  const keyString =
    (cfEnv as unknown as { FOOTBALL_DATA_API_KEY?: string }).FOOTBALL_DATA_API_KEY?.trim() ??
    process.env.FOOTBALL_DATA_API_KEY?.trim();

  if (!keyString || keyString === "YOUR_API_KEY_HERE") {
    throw new Error(
      "FOOTBALL_DATA_API_KEY is not configured. In `.env` set FOOTBALL_DATA_API_KEY=key and restart `npm run dev`.",
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  
  const res = await fetch(`${BASE}${path}`, {
    headers: { "X-Auth-Token": keyString },
    signal: controller.signal,
  }).finally(() => clearTimeout(timeout));

  if (!res.ok) {
    const errorBody = await res.text().catch(() => "");
    throw new Error(`FOOTBALL-DATA.ORG HTTP ${res.status}: ${errorBody}`);
  }

  const body = (await res.json()) as ApiSportsEnvelope<T>;

  if (body.errorCode || body.message) {
    throw new Error(`FOOTBALL-DATA.ORG Error ${body.errorCode}: ${body.message}`);
  }

  return (body.matches || body.standings || body.scorers || body.teams || body) as T;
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
