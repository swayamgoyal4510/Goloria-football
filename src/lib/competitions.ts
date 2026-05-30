/**
 * Competition registry — the single source of truth for all supported
 * competitions in the Football Intelligence Platform.
 *
 * Architecture note:
 *   Only World Cup is active in the MVP. The structure here is intentionally
 *   extensible — adding UCL, Premier League, La Liga, etc. later requires:
 *     1. Uncomment / add the entry below
 *     2. Add seed data JSON in data/seed/
 *     3. Add a route under src/routes/competitions/$competitionId.tsx
 *   No schema changes, no server function rewrites.
 *
 * Accent colours use HSL strings matching the CSS custom property format
 * in src/styles.css (e.g. --competition-wc: 45 90% 55%).
 */

export type CompetitionMeta = {
  /** Slug used as D1 primary key and URL segment. */
  id: string;
  /** Full display name. */
  name: string;
  /** Short name for badges and tight spaces. */
  shortName: string;
  /** 2–4 letter code. */
  code: string;
  /** Competition format. */
  type: "TOURNAMENT" | "LEAGUE" | "CUP";
  /** Geographic scope. */
  region: string;
  /** HSL string for CSS accent colour (without the "hsl()" wrapper). */
  accentHsl: string;
  /** Whether this competition is live/enabled in the current build. */
  enabled: boolean;
};

// ─────────────────────────────────────────────
// Competition Definitions
// ─────────────────────────────────────────────

export const COMPETITIONS: CompetitionMeta[] = [
  // ── ACTIVE (MVP) ─────────────────────────────
  {
    id: "world-cup",
    name: "FIFA World Cup",
    shortName: "World Cup",
    code: "WC",
    type: "TOURNAMENT",
    region: "World",
    accentHsl: "45 90% 55%",        // Gold
    enabled: true,
  },

  // ── DEFERRED (post-MVP, schema-ready) ────────
  {
    id: "ucl",
    name: "UEFA Champions League",
    shortName: "Champions League",
    code: "UCL",
    type: "CUP",
    region: "Europe",
    accentHsl: "217 90% 61%",       // UCL Blue
    enabled: false,
  },
  {
    id: "premier-league",
    name: "Premier League",
    shortName: "Premier League",
    code: "PL",
    type: "LEAGUE",
    region: "England",
    accentHsl: "270 60% 50%",       // PL Purple
    enabled: false,
  },
  {
    id: "la-liga",
    name: "La Liga",
    shortName: "La Liga",
    code: "LL",
    type: "LEAGUE",
    region: "Spain",
    accentHsl: "25 95% 53%",        // La Liga Orange
    enabled: false,
  },
  {
    id: "serie-a",
    name: "Serie A",
    shortName: "Serie A",
    code: "SA",
    type: "LEAGUE",
    region: "Italy",
    accentHsl: "210 75% 45%",       // Serie A Blue
    enabled: false,
  },
  {
    id: "bundesliga",
    name: "Bundesliga",
    shortName: "Bundesliga",
    code: "BL",
    type: "LEAGUE",
    region: "Germany",
    accentHsl: "0 80% 50%",         // Bundesliga Red
    enabled: false,
  },
  {
    id: "euro",
    name: "UEFA European Championship",
    shortName: "Euro",
    code: "EURO",
    type: "TOURNAMENT",
    region: "Europe",
    accentHsl: "210 70% 50%",       // Euro Blue
    enabled: false,
  },
  {
    id: "copa-america",
    name: "Copa América",
    shortName: "Copa América",
    code: "COPA",
    type: "TOURNAMENT",
    region: "South America",
    accentHsl: "150 60% 45%",       // Copa Green
    enabled: false,
  },
];

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

/** All competitions that are currently enabled in this build. */
export const ENABLED_COMPETITIONS = COMPETITIONS.filter((c) => c.enabled);

/** Look up a competition by its ID slug. Returns undefined if not found. */
export function getCompetition(id: string): CompetitionMeta | undefined {
  return COMPETITIONS.find((c) => c.id === id);
}

/** Look up an enabled competition. Throws if not found or not enabled. */
export function requireCompetition(id: string): CompetitionMeta {
  const comp = COMPETITIONS.find((c) => c.id === id);
  if (!comp) throw new Error(`Unknown competition: "${id}"`);
  if (!comp.enabled) throw new Error(`Competition "${id}" is not yet enabled in this build.`);
  return comp;
}

/** The World Cup competition entry — convenience export for WC-specific code. */
export const WORLD_CUP = COMPETITIONS.find((c) => c.id === "world-cup")!;

/**
 * World Cup editions available in the archive.
 * When a new edition is seeded, add its year here.
 */
export const WC_ARCHIVE_YEARS = [1998, 2002, 2006, 2010, 2014, 2018, 2022] as const;

export type WcYear = (typeof WC_ARCHIVE_YEARS)[number];

/** WC 2026 opening ceremony — used by the countdown timer. */
export const WC_2026_DATE = new Date("2026-06-11T18:00:00Z");

/** Derive a D1 season ID from a WC year. */
export function wcSeasonId(year: number): string {
  return `wc-${year}`;
}

/** Knockout stage display labels — used by BracketView and match cards. */
export const STAGE_LABELS: Record<string, string> = {
  GROUP: "Group Stage",
  ROUND_OF_16: "Round of 16",
  QUARTER_FINAL: "Quarter-final",
  SEMI_FINAL: "Semi-final",
  THIRD_PLACE: "Third Place",
  FINAL: "Final",
};

/** Ordered knockout stages for bracket rendering. */
export const KNOCKOUT_STAGE_ORDER = [
  "ROUND_OF_16",
  "QUARTER_FINAL",
  "SEMI_FINAL",
  "THIRD_PLACE",
  "FINAL",
] as const;

export function formatStageLabel(stage: string): string {
  return STAGE_LABELS[stage] ?? stage.replace(/_/g, " ");
}
