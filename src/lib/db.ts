/**
 * D1 Database accessor for the Football Intelligence Platform.
 *
 * Usage in server functions (createServerFn handlers):
 *
 *   import { getDb } from "@/lib/db";
 *
 *   const db = getDb();
 *   const rows = await db.prepare("SELECT * FROM seasons WHERE competition_id = ?")
 *     .bind("world-cup")
 *     .all<SeasonRow>();
 *
 * D1 is a Cloudflare-managed SQLite database.
 * Locally, wrangler creates a SQLite file at:
 *   .wrangler/state/v3/d1/miniflare-D1DatabaseObject/<hash>.sqlite
 *
 * The binding name FOOTBALL_DB is declared in:
 *   - wrangler.jsonc (runtime binding)
 *   - src/worker-env.d.ts (TypeScript types)
 *
 * Binding access strategy:
 *   @cloudflare/vite-plugin virtualizes the `cloudflare:workers` module so
 *   `import { env } from 'cloudflare:workers'` works in both dev (Miniflare)
 *   and production (workerd). The plugin must be active (see vite.config.ts).
 */

// `cloudflare:workers` is the canonical way to access Worker bindings.
// @cloudflare/vite-plugin intercepts this import and provides the Miniflare
// env in dev mode, and the real workerd env in production.
import { env as cfEnv } from "cloudflare:workers";

import type { D1Database } from "@cloudflare/workers-types";

/**
 * Returns the D1 database handle from the Cloudflare Worker environment.
 * Throws a clear error if the binding is not configured — this prevents
 * cryptic "Cannot read property of undefined" errors during development.
 */
export function getDb(): D1Database {
  const db = (cfEnv as unknown as { FOOTBALL_DB?: D1Database }).FOOTBALL_DB;

  if (!db) {
    throw new Error(
      [
        "FOOTBALL_DB D1 binding not found.",
        "To fix this locally:",
        "  1. Run: npx wrangler d1 create football-intelligence",
        "  2. Copy the returned database_id into wrangler.jsonc",
        "  3. Run: npx wrangler d1 migrations apply football-intelligence --local",
        "  4. Restart: npm run dev",
        "",
        "If migrations are already applied, ensure @cloudflare/vite-plugin is",
        "active in dev mode (check vite.config.ts).",
      ].join("\n"),
    );
  }

  return db;
}

/**
 * Convenience helper: run a raw SQL statement and return all rows.
 * Type parameter T should match a D1 row type from src/lib/types.ts.
 *
 * @example
 *   const seasons = await queryAll<SeasonRow>(
 *     "SELECT * FROM seasons WHERE competition_id = ? ORDER BY year DESC",
 *     ["world-cup"]
 *   );
 */
export async function queryAll<T>(sql: string, params: (string | number | null)[] = []): Promise<T[]> {
  const db = getDb();
  const stmt = db.prepare(sql);
  const bound = params.length > 0 ? stmt.bind(...params) : stmt;
  const result = await bound.all<T>();
  return result.results;
}

/**
 * Convenience helper: run a raw SQL statement and return a single row.
 * Returns null if no row matches.
 *
 * @example
 *   const season = await queryOne<SeasonRow>(
 *     "SELECT * FROM seasons WHERE id = ?",
 *     ["wc-2022"]
 *   );
 */
export async function queryOne<T>(sql: string, params: (string | number | null)[] = []): Promise<T | null> {
  const db = getDb();
  const stmt = db.prepare(sql);
  const bound = params.length > 0 ? stmt.bind(...params) : stmt;
  const result = await bound.first<T>();
  return result ?? null;
}

/**
 * Convenience helper: execute a statement that doesn't return rows
 * (INSERT, UPDATE, DELETE). Returns the D1Result metadata.
 *
 * @example
 *   await execute(
 *     "INSERT INTO teams (id, name, tla) VALUES (?, ?, ?)",
 *     ["argentina", "Argentina", "ARG"]
 *   );
 */
export async function execute(sql: string, params: (string | number | null)[] = []): Promise<D1Result> {
  const db = getDb();
  const stmt = db.prepare(sql);
  const bound = params.length > 0 ? stmt.bind(...params) : stmt;
  return await bound.run();
}
