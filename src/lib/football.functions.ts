import { createServerFn } from "@tanstack/react-start";
import {
  WC_LEAGUE_ID,
  LIVE_STATUSES,
  UPCOMING_STATUSES,
  FINISHED_STATUSES,
  ALL_MATCH_STATUSES,
  isKnockoutStage,
  KNOCKOUT_STAGE_ORDER,
} from "./wc.constants";
import { LIVE_MODE } from "./feature-flags";
import {
  getRecentMatchesFromD1,
  getMatchesFromD1,
  getStandingsFromD1,
  getScorersFromD1,
  getKnockoutBracketFromD1,
  getCompetitionTeamsFromD1,
  getOverviewFromD1,
  getMatchFromD1,
  resetD1Cache,
} from "./d1.functions";

// ─────────────────────────────────────────────
// API-Football imports — loaded only when LIVE_MODE is on.
// ─────────────────────────────────────────────
// In archive mode (LIVE_MODE = false), all data comes from D1.
// When WC 2026 goes live, set LIVE_MODE = true in feature-flags.ts
// to re-enable the API-Football data path below.
let apiFootballModule: typeof import("./api-football") | null = null;

async function getApiFootball() {
  if (!apiFootballModule) {
    apiFootballModule = await import("./api-football");
  }
  return apiFootballModule;
}

function sortByKickoff(matches: ApiMatch[]) {
  return [...matches].sort((a, b) => +new Date(a.utcDate) - +new Date(b.utcDate));
}

// ---------- Types (subset) ----------
export type ApiMatch = {
  id: number;
  utcDate: string;
  status: string;
  matchday: number | null;
  stage: string;
  group: string | null;
  competition: { id: number; name: string; code: string; emblem: string };
  homeTeam: { id: number; name: string; shortName: string; tla: string; crest: string };
  awayTeam: { id: number; name: string; shortName: string; tla: string; crest: string };
  score: {
    fullTime: { home: number | null; away: number | null };
    winner: string | null;
  };
  venue?: string | null;
};

export type ApiStanding = {
  position: number;
  team: { id: number; name: string; shortName: string; tla: string; crest: string };
  playedGames: number;
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  form: string | null;
};

export type ApiTeam = {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
  address?: string;
  website?: string;
  founded?: number;
  venue?: string;
  coach?: { name: string | null } | null;
  squad?: Array<{ id: number; name: string; position: string; shirtNumber?: number | null; nationality?: string }>;
  area?: { name: string; flag: string | null };
};

export type ApiScorer = {
  player: { id: number; name: string; nationality: string | null };
  team: { id: number; name: string; tla: string; crest: string };
  goals: number;
  assists: number | null;
  playedMatches: number | null;
};

type ApiFixtureResponse = {
  fixture: {
    id: number;
    date: string;
    venue: { name: string | null } | null;
    status: { short: string; long: string };
  };
  league: { id: number; name: string; logo: string | null; round: string; group?: string | null };
  teams: {
    home: { id: number; name: string; code: string | null; logo: string | null };
    away: { id: number; name: string; code: string | null; logo: string | null };
  };
  goals: { home: number | null; away: number | null };
};

type StandingsLeagueBlock = {
  league: {
    id: number;
    name: string;
    logo: string;
    season: number;
    standings: Array<
      Array<{
        rank: number;
        group: string | null;
        team: { id: number; name: string; code: string | null; logo: string | null };
        all: {
          played: number;
          win: number;
          draw: number;
          lose: number;
          goals: { for: number; against: number };
        };
        points: number;
        goalsDiff: number;
        form: string | null;
      }>
    >;
  };
};

// ---------- Server Functions ----------
// Each function checks LIVE_MODE:
//   • LIVE_MODE = false (default) → read historical data from D1
//   • LIVE_MODE = true            → call API-Football for live WC 2026 data

export const getMatches = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; status?: string; limit?: number; seasonId?: string }) => ({
    competition: d.competition,
    status: d.status ?? UPCOMING_STATUSES,
    limit: d.limit ?? 20,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      resetD1Cache();
      return getMatchesFromD1({ limit: data.limit, seasonId: data.seasonId });
    }

    const api = await getApiFootball();
    const rows = await api.apiFootballCached<ApiFixtureResponse[]>(
      `/fixtures?${api.wcQuery({ status: data.status! })}`,
      data.status === LIVE_STATUSES ? 30_000 : 120_000,
    );
    const matches = sortByKickoff(rows.map(mapFixtureToMatch)).slice(0, data.limit);
    return { matches };
  });

export const getMatchDetails = createServerFn({ method: "GET" })
  .inputValidator((d: { matchId: string | number }) => ({ matchId: String(d.matchId) }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      resetD1Cache();
      return getMatchFromD1(data.matchId);
    }
    const api = await getApiFootball();
    const rows = await api.apiFootballCached<ApiFixtureResponse[]>(`/fixtures?id=${data.matchId}`, 30_000);
    const match = rows[0] ? mapFixtureToMatch(rows[0]) : null;
    return { match };
  });

export const getHeroMatch = createServerFn({ method: "GET" })
  .inputValidator((d: { seasonId?: string }) => ({ seasonId: d.seasonId }))
  .handler(async ({ data }) => {
    let res = await getLiveMatches({ data: { limit: 1, seasonId: data.seasonId } });
    if (res.matches.length > 0) return { match: res.matches[0], type: "live" as const };
    
    res = await getUpcomingMatches({ data: { limit: 1, seasonId: data.seasonId } });
    if (res.matches.length > 0) return { match: res.matches[0], type: "upcoming" as const };
    
    res = await getRecentMatches({ data: { limit: 1, seasonId: data.seasonId } });
    if (res.matches.length > 0) return { match: res.matches[0], type: "recent" as const };
    
    return { match: null, type: null };
  });

export const getTournamentOverview = createServerFn({ method: "GET" })
  .inputValidator((d: { seasonId?: string }) => ({
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    // API-Football doesn't provide a single overview endpoint natively matching our needs.
    // For this UI, we exclusively read the overview from D1 (even in live mode, D1 has the basic shell).
    resetD1Cache();
    return getOverviewFromD1({ seasonId: data.seasonId });
  });

export const getUpcomingMatches = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; limit?: number; seasonId?: string }) => ({
    competition: d.competition,
    limit: d.limit ?? 10,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      // In archive mode there are no upcoming matches — return empty.
      // This prevents the UI from erroring and shows the "no fixtures" message.
      return { matches: [] as ApiMatch[] };
    }

    const api = await getApiFootball();
    const rows = await api.apiFootballCached<ApiFixtureResponse[]>(
      `/fixtures?${api.wcQuery({ status: UPCOMING_STATUSES })}`,
      180_000,
    );
    const matches = sortByKickoff(rows.map(mapFixtureToMatch)).slice(0, data.limit);
    return { matches };
  });

export const getLiveMatches = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; limit?: number; seasonId?: string }) => ({
    competition: d.competition,
    limit: d.limit ?? 10,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      // Archive mode: no live matches.
      return { matches: [] as ApiMatch[] };
    }

    const api = await getApiFootball();
    const rows = await api.apiFootballCached<ApiFixtureResponse[]>(
      `/fixtures?${api.wcQuery({ status: LIVE_STATUSES })}`,
      30_000,
    );
    const matches = sortByKickoff(rows.map(mapFixtureToMatch)).slice(0, data.limit);
    return { matches };
  });

export const getRecentMatches = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; limit?: number; seasonId?: string }) => ({
    competition: d.competition,
    limit: d.limit ?? 15,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      resetD1Cache();
      return getRecentMatchesFromD1({ limit: data.limit, seasonId: data.seasonId });
    }

    const api = await getApiFootball();
    const rows = await api.apiFootballCached<ApiFixtureResponse[]>(
      `/fixtures?${api.wcQuery({ status: FINISHED_STATUSES })}`,
      180_000,
    );
    const matches = sortByKickoff(rows.map(mapFixtureToMatch))
      .reverse()
      .slice(0, data.limit);
    return { matches };
  });

export const getStandings = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; seasonId?: string }) => ({
    competition: d.competition,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      resetD1Cache();
      return getStandingsFromD1({ seasonId: data.seasonId });
    }

    const api = await getApiFootball();
    const rows = await api.apiFootballCached<StandingsLeagueBlock[]>(
      `/standings?${api.wcQuery({})}`,
      300_000,
    );
    const league = rows[0]?.league;
    const rawStandings = league?.standings ?? [];
    const flatGroups: Array<{ group: string; table: ApiStanding[] }> = [];

    for (const groupRows of rawStandings) {
      if (!groupRows || groupRows.length === 0) continue;
      const groupName = groupRows[0].group ?? "Group";
      const table: ApiStanding[] = groupRows.map((row) => ({
        position: row.rank,
        team: {
          id: row.team.id,
          name: row.team.name,
          shortName: row.team.name,
          tla: row.team.code ?? row.team.name.slice(0, 3).toUpperCase(),
          crest: row.team.logo ?? "",
        },
        playedGames: row.all.played,
        won: row.all.win,
        draw: row.all.draw,
        lost: row.all.lose,
        points: row.points,
        goalsFor: row.all.goals.for,
        goalsAgainst: row.all.goals.against,
        goalDifference: row.goalsDiff,
        form: row.form,
      }));
      flatGroups.push({ group: groupName, table });
    }

    const season = api.getWcSeason();
    const totalTable = flatGroups.flatMap((g) => g.table);
    return {
      competition: {
        name: league?.name ?? "World Cup",
        code: String(league?.id ?? WC_LEAGUE_ID),
        emblem: league?.logo ?? "",
      },
      season: {
        startDate: `${season}-01-01`,
        endDate: `${season}-12-31`,
        currentMatchday: 0,
      },
      table: totalTable,
      groups: flatGroups.sort((a, b) => a.group.localeCompare(b.group)),
    };
  });

export const getScorers = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; limit?: number; seasonId?: string }) => ({
    competition: d.competition,
    limit: d.limit ?? 10,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      resetD1Cache();
      return getScorersFromD1({ limit: data.limit, seasonId: data.seasonId });
    }

    const api = await getApiFootball();
    const rows = await api.apiFootballCached<
      Array<{
        player: { id: number; name: string; nationality: string | null };
        statistics: Array<{
          team: { id: number; name: string; logo: string | null };
          goals: { total: number | null; assists: number | null };
          games: { played: number | null };
        }>;
      }>
    >(`/players/topscorers?${api.wcQuery({})}`, 300_000);

    const scorers: ApiScorer[] = rows
      .map((row) => {
        const s = row.statistics[0];
        if (!s) return null;
        return {
          player: {
            id: row.player.id,
            name: row.player.name,
            nationality: row.player.nationality,
          },
          team: {
            id: s.team.id,
            name: s.team.name,
            tla: s.team.name.slice(0, 3).toUpperCase(),
            crest: s.team.logo ?? "",
          },
          goals: s.goals.total ?? 0,
          assists: s.goals.assists ?? null,
          playedMatches: s.games.played ?? null,
        };
      })
      .filter((s): s is ApiScorer => s != null)
      .slice(0, data.limit);

    return {
      scorers,
      competition: { name: "World Cup", code: String(WC_LEAGUE_ID), emblem: "" },
    };
  });

export const getKnockoutBracket = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; seasonId?: string }) => ({
    competition: d.competition,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      resetD1Cache();
      return getKnockoutBracketFromD1({ seasonId: data.seasonId });
    }

    const api = await getApiFootball();
    const rows = await api.apiFootballCached<ApiFixtureResponse[]>(
      `/fixtures?${api.wcQuery({ status: ALL_MATCH_STATUSES })}`,
      120_000,
    );
    const allMatches = rows.map(mapFixtureToMatch);
    const knockout = sortByKickoff(
      allMatches.filter(
        (m) =>
          isKnockoutStage(m.stage) ||
          (!m.group && !/^GROUP/i.test(m.stage)),
      ),
    );

    const byStage: Record<string, ApiMatch[]> = {};
    for (const m of knockout) {
      if (!byStage[m.stage]) byStage[m.stage] = [];
      byStage[m.stage].push(m);
    }

    const stages = [
      ...KNOCKOUT_STAGE_ORDER.filter((s) => byStage[s]?.length),
      ...Object.keys(byStage).filter((s) => !KNOCKOUT_STAGE_ORDER.includes(s as never)),
    ];

    return { stages, byStage, matches: knockout };
  });

export const getCompetitionTeams = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; seasonId?: string }) => ({
    competition: d.competition,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      resetD1Cache();
      return getCompetitionTeamsFromD1({ seasonId: data.seasonId });
    }

    const api = await getApiFootball();
    const rows = await api.apiFootballCached<
      Array<{
        team: { id: number; name: string; code: string | null; logo: string | null };
        venue: { name: string | null } | null;
      }>
    >(`/teams?${api.wcQuery({})}`, 300_000);

    const teams: ApiTeam[] = rows.map((row) => ({
      id: row.team.id,
      name: row.team.name,
      shortName: row.team.name,
      tla: row.team.code ?? row.team.name.slice(0, 3).toUpperCase(),
      crest: row.team.logo ?? "",
      venue: row.venue?.name ?? undefined,
    }));

    return {
      teams,
      competition: { name: "World Cup", code: String(WC_LEAGUE_ID) },
    };
  });

export const getTeamProfile = createServerFn({ method: "GET" })
  .inputValidator((d: { teamId: string }) => ({ teamId: d.teamId }))
  .handler(async ({ data }) => {
    // 1. Find team basic info from NATIONAL_TEAMS
    const { NATIONAL_TEAMS } = await import("./teams");
    const teamProfiles = await import("../data/team-profiles.json");
    
    const teamBase = NATIONAL_TEAMS.find(t => t.id === data.teamId);
    if (!teamBase) throw new Error("Team not found");

    const richProfile = (teamProfiles as any).default?.[teamBase.code] || (teamProfiles as any)[teamBase.code];

    const profile = {
      team: {
        id: teamBase.id,
        name: teamBase.name,
        code: teamBase.code,
        ranking: teamBase.ranking,
        confederation: teamBase.confederation,
      },
      coach: richProfile?.coach || null as { name: string; photoUrl?: string; nationality?: string; photo?: string; age?: number } | null,
      squad: [] as { id: number; name: string; position: string; number: number; photo: string }[],
      stats: richProfile ? { appearances: richProfile.appearances } : null,
      overview: richProfile?.overview || null,
      captain: richProfile?.captain || null,
      topPlayers: richProfile?.topPlayers || null,
      recentForm: richProfile?.recentForm || null,
      statusBadge: richProfile?.statusBadge || null,
      worldCupRecord: richProfile?.worldCupRecord || null,
      accentGradient: richProfile?.accentGradient || null,
    };

    if (!LIVE_MODE) {
      return profile;
    }

    const api = await getApiFootball();
    try {
      // Find API-Football team ID
      const teamRes = await api.apiFootballCached<any[]>(`/teams?name=${encodeURIComponent(teamBase.name)}`, 300_000);
      const apiTeam = teamRes?.[0]?.team;
      
      if (apiTeam?.id) {
        // Fetch Coach
        const coachRes = await api.apiFootballCached<any[]>(`/coachs?team=${apiTeam.id}`, 300_000);
        if (coachRes && coachRes.length > 0) {
           const c = coachRes[0];
           profile.coach = {
             name: c.name,
             nationality: c.nationality,
             photo: c.photo,
             age: c.age,
           };
        }

        // Fetch Squad
        const squadRes = await api.apiFootballCached<any[]>(`/players/squads?team=${apiTeam.id}`, 300_000);
        if (squadRes && squadRes.length > 0 && squadRes[0].players) {
           profile.squad = squadRes[0].players.map((p: any) => ({
             id: p.id,
             name: p.name,
             position: p.position,
             number: p.number,
             photo: p.photo
           }));
        }
      }
    } catch (e) {
      console.error("Failed to fetch team profile from API-Football", e);
    }

    return profile;
  });

// ─────────────────────────────────────────────
// API-Football response mapper (used only when LIVE_MODE is on)
// ─────────────────────────────────────────────

function mapFixtureToMatch(row: ApiFixtureResponse): ApiMatch {
  const { fixture, league, teams, goals } = row;
  const homeGoals = goals.home;
  const awayGoals = goals.away;
  let winner: string | null = null;
  if (homeGoals != null && awayGoals != null && /FT|AET|PEN/i.test(fixture.status.short)) {
    winner = homeGoals > awayGoals ? "HOME_TEAM" : homeGoals < awayGoals ? "AWAY_TEAM" : "DRAW";
  }
  return {
    id: fixture.id,
    utcDate: fixture.date,
    status: fixture.status.short,
    matchday: null,
    stage: league.round,
    group: league.group ?? null,
    competition: {
      id: league.id,
      name: league.name,
      code: String(league.id),
      emblem: league.logo ?? "",
    },
    homeTeam: {
      id: teams.home.id,
      name: teams.home.name,
      shortName: teams.home.name,
      tla: teams.home.code ?? teams.home.name.slice(0, 3).toUpperCase(),
      crest: teams.home.logo ?? "",
    },
    awayTeam: {
      id: teams.away.id,
      name: teams.away.name,
      shortName: teams.away.name,
      tla: teams.away.code ?? teams.away.name.slice(0, 3).toUpperCase(),
      crest: teams.away.logo ?? "",
    },
    score: {
      fullTime: { home: homeGoals, away: awayGoals },
      winner,
    },
    venue: fixture.venue?.name ?? null,
  };
}
