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
  score?: {
    penalty?: { home: number | null; away: number | null };
  };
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
      return getMatchesFromD1({ limit: data.limit, seasonId: data.seasonId });
    }

    const api = await getApiFootball();
    const apiState = api.createApiState();
    const rows = await api.apiFootballCached<ApiFixtureResponse[]>(
      apiState,
      `/fixtures?${api.wcQuery({ status: data.status! }, apiState)}`,
      data.status === LIVE_STATUSES ? 60_000 : 180_000,
    );
    const matches = sortByKickoff(rows.map(mapFixtureToMatch)).slice(0, data.limit);
    return { matches };
  });

export const getMatchDetails = createServerFn({ method: "GET" })
  .inputValidator((d: { matchId: string | number }) => ({ matchId: String(d.matchId) }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      return getMatchFromD1(data.matchId);
    }
    const api = await getApiFootball();
    const apiState = api.createApiState();
    const rows = await api.apiFootballCached<ApiFixtureResponse[]>(apiState, `/fixtures?id=${data.matchId}`, 60_000);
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
    return getOverviewFromD1({ seasonId: data.seasonId });
  });

export const getUpcomingMatches = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; limit?: number; seasonId?: string }) => ({
    competition: d.competition,
    limit: d.limit ?? 10,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    // Read the stable historical baseline data from D1 first.
    const d1Data = await getMatchesFromD1({ seasonId: data.seasonId, limit: 1000 });
    const upcoming = d1Data.matches.filter(m => /NS|TBD|PST|ABD|CANC/i.test(m.status));
    
    // API is completely bypassed for upcoming matches, reducing quota usage.
    return { matches: upcoming.slice(0, data.limit) };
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
    const apiState = api.createApiState();
    const rows = await api.apiFootballCached<ApiFixtureResponse[]>(
      apiState,
      `/fixtures?${api.wcQuery({ status: LIVE_STATUSES }, apiState)}`,
      60_000,
    );
    const matches = sortByKickoff(rows.map(mapFixtureToMatch)).slice(0, data.limit);

    // Intercept and persist finished matches
    const finishedMatches = matches.filter(m => /FT|AET|PEN/i.test(m.status));
    if (finishedMatches.length > 0) {
      // Import dynamically to avoid circular dependencies and execute async without blocking
      import("./d1.functions").then(({ upsertMatch }) => {
        for (const match of finishedMatches) {
          upsertMatch(match).catch(err => console.error("Failed to upsert match to D1", err));
        }
      });
    }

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
      return getRecentMatchesFromD1({ limit: data.limit, seasonId: data.seasonId });
    }

    const api = await getApiFootball();
    const apiState = api.createApiState();
    const rows = await api.apiFootballCached<ApiFixtureResponse[]>(
      apiState,
      `/fixtures?${api.wcQuery({ status: FINISHED_STATUSES }, apiState)}`,
      3_600_000,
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
    // 1. Fetch stable historical baseline data from D1 first.
    const baseline = await getStandingsFromD1({ seasonId: data.seasonId });

    if (!LIVE_MODE) {
      return baseline;
    }

    // 2. Fetch actively running live games from API
    const api = await getApiFootball();
    const apiState = api.createApiState();
    const liveRows = await api.apiFootballCached<ApiFixtureResponse[]>(
      apiState,
      `/fixtures?${api.wcQuery({ status: LIVE_STATUSES }, apiState)}`,
      60_000,
    );

    if (liveRows.length === 0) {
      return baseline; // No live games, return stable D1 baseline
    }

    // 3. Dynamically calculate live points/goals and merge them cleanly into the D1 payload
    const liveMatches = liveRows.map(mapFixtureToMatch);
    for (const match of liveMatches) {
      const homeScore = match.score.fullTime.home ?? 0;
      const awayScore = match.score.fullTime.away ?? 0;
      
      const homeTeamTla = match.homeTeam.tla;
      const awayTeamTla = match.awayTeam.tla;
      
      let homePoints = 0, homeWin = 0, homeDraw = 0, homeLoss = 0;
      let awayPoints = 0, awayWin = 0, awayDraw = 0, awayLoss = 0;
      
      if (homeScore > awayScore) {
         homePoints = 3; homeWin = 1; awayLoss = 1;
      } else if (homeScore < awayScore) {
         awayPoints = 3; awayWin = 1; homeLoss = 1;
      } else {
         homePoints = 1; awayPoints = 1; homeDraw = 1; awayDraw = 1;
      }
      
      for (const entry of baseline.table) {
        if (entry.team.tla === homeTeamTla) {
          entry.playedGames += 1;
          entry.won += homeWin;
          entry.draw += homeDraw;
          entry.lost += homeLoss;
          entry.points += homePoints;
          entry.goalsFor += homeScore;
          entry.goalsAgainst += awayScore;
          entry.goalDifference = entry.goalsFor - entry.goalsAgainst;
        } else if (entry.team.tla === awayTeamTla) {
          entry.playedGames += 1;
          entry.won += awayWin;
          entry.draw += awayDraw;
          entry.lost += awayLoss;
          entry.points += awayPoints;
          entry.goalsFor += awayScore;
          entry.goalsAgainst += homeScore;
          entry.goalDifference = entry.goalsFor - entry.goalsAgainst;
        }
      }
    }

    // Re-sort groups
    for (const group of baseline.groups) {
      group.table.sort((a, b) => {
         if (b.points !== a.points) return b.points - a.points;
         if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
         return b.goalsFor - a.goalsFor;
      });
      group.table.forEach((entry, idx) => entry.position = idx + 1);
    }

    // Re-sort total table
    baseline.table.sort((a, b) => {
         if (b.points !== a.points) return b.points - a.points;
         if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
         return b.goalsFor - a.goalsFor;
    });

    return baseline;
  });

export const getScorers = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; limit?: number; seasonId?: string }) => ({
    competition: d.competition,
    limit: d.limit ?? 10,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      return getScorersFromD1({ limit: data.limit, seasonId: data.seasonId });
    }

    const api = await getApiFootball();
    const apiState = api.createApiState();
    const rows = await api.apiFootballCached<
      Array<{
        player: { id: number; name: string; nationality: string | null };
        statistics: Array<{
          team: { id: number; name: string; logo: string | null };
          goals: { total: number | null; assists: number | null };
          games: { played: number | null };
        }>;
      }>
    >(apiState, `/players/topscorers?${api.wcQuery({}, apiState)}`, 3_600_000);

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
  .handler(async () => {
    // API-Football free tier bypass: Provide a static skeleton of the 2026 R32 fixtures.
    const groups = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
    const skeletonMatches: ApiMatch[] = Array.from({ length: 16 }).map((_, i) => {
      const homeGroup = groups[i % 12];
      const awayGroup = groups[(i + 3) % 12];
      
      return {
        id: 10000 + i,
        utcDate: `2026-06-${28 + Math.floor(i / 4)}T18:00:00Z`, // Dummy schedule
        status: "TBD",
        matchday: null,
        stage: "ROUND_OF_32",
        group: null,
        competition: { id: 1, name: "World Cup 2026", code: "1", emblem: "" },
        homeTeam: {
          id: -1,
          name: `Winner Group ${homeGroup}`,
          shortName: `1${homeGroup}`,
          tla: `1${homeGroup}`,
          crest: "",
        },
        awayTeam: {
          id: -2,
          name: `Runner-up Group ${awayGroup}`,
          shortName: `2${awayGroup}`,
          tla: `2${awayGroup}`,
          crest: "",
        },
        score: {
          fullTime: { home: null, away: null },
          winner: null,
        },
      };
    });

    const { buildBracketTree } = await import("./bracket-progression");
    return buildBracketTree(skeletonMatches);
  });

export const getCompetitionTeams = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; seasonId?: string }) => ({
    competition: d.competition,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      return getCompetitionTeamsFromD1({ seasonId: data.seasonId });
    }

    const api = await getApiFootball();
    const apiState = api.createApiState();
    const rows = await api.apiFootballCached<
      Array<{
        team: { id: number; name: string; code: string | null; logo: string | null };
        venue: { name: string | null } | null;
      }>
    >(apiState, `/teams?${api.wcQuery({}, apiState)}`, 86_400_000);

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

    interface TeamProfileData {
      coach?: { name: string; photoUrl?: string; nationality?: string; photo?: string; age?: number };
      appearances?: number;
      overview?: string;
      captain?: string;
      topPlayers?: string[];
      recentForm?: string;
      statusBadge?: string;
      worldCupRecord?: string;
      accentGradient?: string;
    }
    type TeamProfilesImport = { default?: Record<string, TeamProfileData> } & Record<string, TeamProfileData>;
    const profiles = teamProfiles as unknown as TeamProfilesImport;
    const richProfile = profiles.default?.[teamBase.code] || profiles[teamBase.code];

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
    const apiState = api.createApiState();
    try {
      // Find API-Football team ID
      const teamRes = await api.apiFootballCached<Array<{ team: { id: number } }>>(apiState, `/teams?name=${encodeURIComponent(teamBase.name)}`, 86_400_000);
      const apiTeam = teamRes?.[0]?.team;
      
      if (apiTeam?.id) {
        // Fetch Coach
        const coachRes = await api.apiFootballCached<Array<{ name: string; nationality: string; photo: string; age: number }>>(apiState, `/coachs?team=${apiTeam.id}`, 86_400_000);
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
        const squadRes = await api.apiFootballCached<Array<{ players: Array<{ id: number; name: string; position: string; number: number; photo: string }> }>>(apiState, `/players/squads?team=${apiTeam.id}`, 86_400_000);
        if (squadRes && squadRes.length > 0 && squadRes[0].players) {
           profile.squad = squadRes[0].players.map((p) => ({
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
    if (homeGoals > awayGoals) {
      winner = "HOME_TEAM";
    } else if (homeGoals < awayGoals) {
      winner = "AWAY_TEAM";
    } else {
      const penHome = row.score?.penalty?.home;
      const penAway = row.score?.penalty?.away;
      if (penHome != null && penAway != null && penHome !== penAway) {
        winner = penHome > penAway ? "HOME_TEAM" : "AWAY_TEAM";
      } else {
        winner = "DRAW";
      }
    }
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
