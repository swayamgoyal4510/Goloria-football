/** Cloudflare Worker bindings (wrangler.jsonc). */
interface Env {
  /** D1 database — Football Intelligence Platform data store. */
  FOOTBALL_DB: D1Database;

  /**
   * Cloudflare KV — shared response cache for API-FOOTBALL requests.
   * Retained for live-score reintroduction before WC 2026 launch.
   */
  WC_CACHE: KVNamespace;

  /**
   * API-FOOTBALL secret key.
   * Optional in MVP (D1 is the data source).
   * Required when LIVE_MODE is re-enabled.
   */
  API_FOOTBALL_KEY?: string;
}
