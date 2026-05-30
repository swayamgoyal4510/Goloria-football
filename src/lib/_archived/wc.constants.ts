/**
 * ARCHIVED — API-FOOTBALL-specific World Cup constants.
 *
 * Archived during the Football Intelligence Platform pivot (May 2026).
 * Reason: These constants are tied to API-FOOTBALL's data model
 *         (league ID 1, fixture status short codes like "1H", "FT", etc.)
 *         and the KV-cached request pattern.
 *
 * The new architecture uses Cloudflare D1 with curated seed data.
 * Stage strings, status codes, and group formats in D1 follow a
 * standardised internal schema defined in src/lib/types.ts.
 *
 * TO REACTIVATE: Copy back to src/lib/wc.constants.ts and restore
 *                imports in api-football.ts and football.functions.ts.
 */

/** API-FOOTBALL league + season for FIFA World Cup 2026 */
export const WC_LEAGUE_ID = 1;
/** Target season — used first; auto-falls back on free plan. */
export const WC_SEASON_PREFERRED = 2026;
/** Free API-FOOTBALL plans only include World Cup through 2022. */
export const WC_SEASON_FALLBACK = 2022;

// API-FOOTBALL fixture status short codes
// NS/TBD: not started, 1H/2H/ET/BT/PT: live, FT/AET/PEN: finished.
export const LIVE_STATUSES = "1H,2H,ET,BT,PT";
export const UPCOMING_STATUSES = "NS,TBD";
export const FINISHED_STATUSES = "FT,AET,PEN";
export const ALL_MATCH_STATUSES = `${LIVE_STATUSES},${UPCOMING_STATUSES},${FINISHED_STATUSES}`;

export const KNOCKOUT_STAGES = [
  "LAST_16",
  "ROUND_OF_16",
  "QUARTER_FINALS",
  "SEMI_FINALS",
  "THIRD_PLACE",
  "FINAL",
] as const;

export type KnockoutStage = (typeof KNOCKOUT_STAGES)[number];

export const KNOCKOUT_STAGE_ORDER: KnockoutStage[] = [
  "ROUND_OF_16",
  "LAST_16",
  "QUARTER_FINALS",
  "SEMI_FINALS",
  "THIRD_PLACE",
  "FINAL",
];

export function formatStage(stage: string) {
  return stage.replaceAll("_", " ").replace(/^World Cup\s*-\s*/i, "");
}

export function formatGroup(group: string) {
  return group.replace(/^GROUP[_\s]*/i, "Group ");
}

export function isLiveStatus(status: string) {
  const s = status.toUpperCase();
  return s === "LIVE" || s === "1H" || s === "2H" || s === "ET" || s === "BT" || s === "PT";
}

export function isKnockoutStage(stage: string) {
  return (KNOCKOUT_STAGES as readonly string[]).includes(stage);
}
