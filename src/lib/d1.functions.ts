/**
 * D1-backed data access for the Football Intelligence Platform.
 *
 * Each function queries the local D1 database and returns data
 * in the exact same shape as the API-Football equivalents in
 * football.functions.ts. This allows routes to switch data sources
 * without any UI changes.
 *
 * D1 contains the historical World Cup archive (1998–2022).
 * API-Football remains available for live WC 2026 data when LIVE_MODE is enabled.
 */

import { queryAll, queryOne } from "./db";
import type {
  MatchRow,
  TeamRow,
  GroupRow,
  StandingRow,
  SeasonRow,
  PlayerStatRow,
} from "./types";
import type { ApiMatch, ApiStanding, ApiScorer, ApiTeam } from "./football.functions";
import { KNOCKOUT_STAGE_ORDER, isKnockoutStage } from "./wc.constants";

// ─────────────────────────────────────────────
// Internal helpers
// ─────────────────────────────────────────────

/** Cache team rows per request to avoid repeated queries. */
let teamCache: Map<string, TeamRow> | null = null;

async function loadTeams(): Promise<Map<string, TeamRow>> {
  if (teamCache) return teamCache;
  const rows = await queryAll<TeamRow>("SELECT * FROM teams");
  teamCache = new Map(rows.map((t) => [t.id, t]));
  return teamCache;
}

/** Convert a D1 TeamRow into the ApiMatch team shape. */
function toApiTeam(t: TeamRow) {
  return {
    id: 0, // numeric ID not used by UI — it uses tla/name/crest
    name: t.name,
    shortName: t.short_name,
    tla: t.tla,
    crest: t.crest_url ?? "",
  };
}

/** Get the current default season — latest WC edition. */
async function getDefaultSeasonId(): Promise<string> {
  const row = await queryOne<{ id: string }>(
    "SELECT id FROM seasons WHERE competition_id = 'world-cup' ORDER BY year DESC LIMIT 1",
  );
  return row?.id ?? "wc-2022";
}

/** Convert a D1 MatchRow + team data into an ApiMatch. */
function toApiMatch(m: MatchRow, teams: Map<string, TeamRow>): ApiMatch {
  const home = teams.get(m.home_team_id);
  const away = teams.get(m.away_team_id);

  let winner: string | null = null;
  if (m.winner === "HOME") winner = "HOME_TEAM";
  else if (m.winner === "AWAY") winner = "AWAY_TEAM";
  else if (m.winner === "DRAW") winner = "DRAW";

  // Map D1 status to API-Football short codes the UI understands
  let statusShort: string;
  switch (m.status) {
    case "FINISHED":
      statusShort = m.home_pen != null ? "PEN" : "FT";
      break;
    case "LIVE":
      statusShort = "LIVE";
      break;
    case "SCHEDULED":
      statusShort = "NS";
      break;
    default:
      statusShort = m.status;
  }

  return {
    id: m.id as unknown as number, // string ID, cast for type compat
    utcDate: m.utc_date,
    status: statusShort,
    matchday: m.matchday,
    stage: m.stage,
    group: m.group_id,
    competition: {
      id: 1,
      name: "FIFA World Cup",
      code: "WC",
      emblem: "",
    },
    homeTeam: home ? toApiTeam(home) : { id: 0, name: m.home_team_id, shortName: m.home_team_id, tla: "???", crest: "" },
    awayTeam: away ? toApiTeam(away) : { id: 0, name: m.away_team_id, shortName: m.away_team_id, tla: "???", crest: "" },
    score: {
      fullTime: { home: m.home_score, away: m.away_score },
      winner,
    },
    venue: m.venue,
  };
}

// ─────────────────────────────────────────────
// Public D1 query functions
// ─────────────────────────────────────────────

/**
 * Get finished matches from D1.
 * Returns matches in reverse chronological order (most recent first).
 */
export async function getRecentMatchesFromD1(opts: {
  seasonId?: string;
  limit?: number;
}): Promise<{ matches: ApiMatch[] }> {
  const sid = opts.seasonId ?? (await getDefaultSeasonId());
  const limit = opts.limit ?? 20;
  const teams = await loadTeams();

  const rows = await queryAll<MatchRow>(
    `SELECT * FROM matches
     WHERE season_id = ? AND status = 'FINISHED'
     ORDER BY utc_date DESC
     LIMIT ?`,
    [sid, limit],
  );

  return { matches: rows.map((m) => toApiMatch(m, teams)) };
}

/**
 * Get all matches for a season, optionally filtered by stage.
 */
export async function getMatchesFromD1(opts: {
  seasonId?: string;
  stage?: string;
  limit?: number;
}): Promise<{ matches: ApiMatch[] }> {
  const sid = opts.seasonId ?? (await getDefaultSeasonId());
  const limit = opts.limit ?? 64;
  const teams = await loadTeams();

  let sql = "SELECT * FROM matches WHERE season_id = ?";
  const params: (string | number)[] = [sid];

  if (opts.stage) {
    sql += " AND stage = ?";
    params.push(opts.stage);
  }

  sql += " ORDER BY utc_date ASC LIMIT ?";
  params.push(limit);

  const rows = await queryAll<MatchRow>(sql, params);
  return { matches: rows.map((m) => toApiMatch(m, teams)) };
}

/**
 * Get a single match by ID from D1.
 */
export async function getMatchFromD1(matchId: string | number): Promise<{ match: ApiMatch | null }> {
  const teams = await loadTeams();
  const row = await queryOne<MatchRow>("SELECT * FROM matches WHERE id = ?", [String(matchId)]);
  if (!row) return { match: null };
  return { match: toApiMatch(row, teams) };
}

/**
 * Get group standings from D1.
 * Returns the same shape that the stats and teams routes expect.
 */
export async function getStandingsFromD1(opts: {
  seasonId?: string;
}): Promise<{
  competition: { name: string; code: string; emblem: string };
  season: { startDate: string; endDate: string; currentMatchday: number };
  table: ApiStanding[];
  groups: Array<{ group: string; table: ApiStanding[] }>;
}> {
  const sid = opts.seasonId ?? (await getDefaultSeasonId());
  const teams = await loadTeams();

  const season = await queryOne<SeasonRow>(
    "SELECT * FROM seasons WHERE id = ?",
    [sid],
  );

  const groups = await queryAll<GroupRow>(
    "SELECT * FROM groups WHERE season_id = ? ORDER BY sort_order",
    [sid],
  );

  const standings = await queryAll<StandingRow>(
    "SELECT * FROM standings WHERE season_id = ? ORDER BY group_id, position",
    [sid],
  );

  const standingsByGroup = new Map<string, StandingRow[]>();
  for (const s of standings) {
    const arr = standingsByGroup.get(s.group_id) ?? [];
    arr.push(s);
    standingsByGroup.set(s.group_id, arr);
  }

  const flatGroups: Array<{ group: string; table: ApiStanding[] }> = [];

  for (const g of groups) {
    const groupStandings = standingsByGroup.get(g.id) ?? [];
    const table: ApiStanding[] = groupStandings.map((s) => {
      const team = teams.get(s.team_id);
      return {
        position: s.position,
        team: team
          ? toApiTeam(team)
          : { id: 0, name: s.team_id, shortName: s.team_id, tla: "???", crest: "" },
        playedGames: s.played,
        won: s.won,
        draw: s.drawn,
        lost: s.lost,
        points: s.points,
        goalsFor: s.goals_for,
        goalsAgainst: s.goals_against,
        goalDifference: s.goal_difference,
        form: s.form,
      };
    });
    flatGroups.push({ group: g.name, table });
  }

  const totalTable = flatGroups.flatMap((g) => g.table);

  return {
    competition: {
      name: season?.competition_id === "world-cup" ? "FIFA World Cup" : "Competition",
      code: "WC",
      emblem: "",
    },
    season: {
      startDate: season?.start_date ?? "",
      endDate: season?.end_date ?? "",
      currentMatchday: 0,
    },
    table: totalTable,
    groups: flatGroups,
  };
}

/**
 * Get tournament overview data from D1.
 */
export async function getOverviewFromD1(opts: {
  seasonId?: string;
}) {
  const sid = opts.seasonId ?? (await getDefaultSeasonId());
  const teams = await loadTeams();

  const season = await queryOne<SeasonRow>(
    "SELECT * FROM seasons WHERE id = ?",
    [sid],
  );

  if (!season) {
    throw new Error(`Season not found: ${sid}`);
  }

  return {
    id: season.id,
    year: season.year,
    host: season.host_country,
    startDate: season.start_date,
    endDate: season.end_date,
    winner: season.winner_team_id ? toApiTeam(teams.get(season.winner_team_id)!) : null,
    runnerUp: season.runner_up_id ? toApiTeam(teams.get(season.runner_up_id)!) : null,
    thirdPlace: season.third_place_id ? toApiTeam(teams.get(season.third_place_id)!) : null,
    goldenBoot: season.golden_boot,
    goldenBall: season.golden_ball,
    goldenGlove: season.golden_glove,
    totalGoals: season.total_goals,
    totalAttendance: season.total_attendance,
    totalMatches: season.total_matches,
  };
}

/**
 * Get top scorers from D1.
 */
export async function getScorersFromD1(opts: {
  seasonId?: string;
  limit?: number;
}): Promise<{
  scorers: ApiScorer[];
  competition: { name: string; code: string; emblem: string };
}> {
  const sid = opts.seasonId ?? (await getDefaultSeasonId());
  const limit = opts.limit ?? 10;
  const teams = await loadTeams();

  const rows = await queryAll<
    PlayerStatRow & { player_name: string; player_nationality: string | null }
  >(
    `SELECT ps.*, p.name AS player_name, p.nationality AS player_nationality
     FROM player_stats ps
     JOIN players p ON ps.player_id = p.id
     WHERE ps.season_id = ?
     ORDER BY ps.goals DESC
     LIMIT ?`,
    [sid, limit],
  );

  const scorers: ApiScorer[] = rows.map((row) => {
    const team = teams.get(row.team_id);
    return {
      player: {
        id: 0,
        name: row.player_name,
        nationality: row.player_nationality,
      },
      team: {
        id: 0,
        name: team?.name ?? row.team_id,
        tla: team?.tla ?? "???",
        crest: team?.crest_url ?? "",
      },
      goals: row.goals,
      assists: row.assists,
      playedMatches: row.appearances,
    };
  });

  return {
    scorers,
    competition: { name: "FIFA World Cup", code: "WC", emblem: "" },
  };
}

/**
 * Get knockout bracket from D1.
 * Returns stages in KNOCKOUT_STAGE_ORDER with matches grouped by stage.
 */
export async function getKnockoutBracketFromD1(opts: {
  seasonId?: string;
}): Promise<{
  stages: string[];
  byStage: Record<string, ApiMatch[]>;
  matches: ApiMatch[];
}> {
  const sid = opts.seasonId ?? (await getDefaultSeasonId());
  const teams = await loadTeams();

  const rows = await queryAll<MatchRow>(
    `SELECT * FROM matches
     WHERE season_id = ? AND stage != 'GROUP'
     ORDER BY utc_date ASC`,
    [sid],
  );

  const allMatches = rows.map((m) => toApiMatch(m, teams));

  const byStage: Record<string, ApiMatch[]> = {};
  for (const m of allMatches) {
    if (!byStage[m.stage]) byStage[m.stage] = [];
    byStage[m.stage].push(m);
  }

  const stages = [
    ...KNOCKOUT_STAGE_ORDER.filter((s) => byStage[s]?.length),
    ...Object.keys(byStage).filter(
      (s) => !(KNOCKOUT_STAGE_ORDER as readonly string[]).includes(s),
    ),
  ];

  return { stages, byStage, matches: allMatches };
}

/**
 * Get all teams for a season from D1.
 */
export async function getCompetitionTeamsFromD1(opts: {
  seasonId?: string;
}): Promise<{
  teams: ApiTeam[];
  competition: { name: string; code: string };
}> {
  const sid = opts.seasonId ?? (await getDefaultSeasonId());

  // Get team IDs that appeared in this season's standings
  const standingTeams = await queryAll<{ team_id: string }>(
    "SELECT DISTINCT team_id FROM standings WHERE season_id = ?",
    [sid],
  );

  const allTeams = await loadTeams();
  const teams: ApiTeam[] = standingTeams
    .map((st) => {
      const t = allTeams.get(st.team_id);
      if (!t) return null;
      return {
        id: 0,
        name: t.name,
        shortName: t.short_name,
        tla: t.tla,
        crest: t.crest_url ?? "",
        venue: t.venue ?? undefined,
      } as ApiTeam;
    })
    .filter((t): t is ApiTeam => t !== null);

  return {
    teams,
    competition: { name: "FIFA World Cup", code: "WC" },
  };
}

/**
 * Reset the team cache. Called at the start of each request cycle
 * to ensure fresh data (D1 may have been updated between requests).
 */
export function resetD1Cache() {
  teamCache = null;
}
