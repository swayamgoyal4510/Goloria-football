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
  status: string;
  utcDate: string;
  matchday?: number | null;
  stage?: string;
  group?: string | null;
  homeTeam: { id?: number; name: string; shortName?: string; tla?: string; crest?: string };
  awayTeam: { id?: number; name: string; shortName?: string; tla?: string; crest?: string };
  score?: {
    fullTime?: { home: number | null; away: number | null };
    winner?: string | null;
  };
  competition?: { id: number; name: string; code?: string; emblem?: string };
  venue?: string | { name: string; city?: string } | null;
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

type FootballDataMatch = {
  id: number;
  status: string;
  utcDate: string;
  matchday?: number | null;
  stage?: string;
  group?: string | null;
  homeTeam: { id?: number; name: string; shortName?: string; tla?: string; crest?: string };
  awayTeam: { id?: number; name: string; shortName?: string; tla?: string; crest?: string };
  score?: {
    fullTime?: { home: number | null; away: number | null };
    winner?: string | null;
  };
  competition?: { id: number; name: string; code?: string; emblem?: string };
  venue?: any;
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
  .inputValidator((d: { competition?: string; status?: string; limit?: number; seasonId?: string } = {}) => ({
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
    
    const queryParams: Record<string, string> = {};
    if (data.status && data.status !== "ALL") {
      queryParams.status = data.status;
    }
    
    const rows = await api.apiFootballCached<any[]>(
      apiState,
      `/competitions/WC/matches?${api.wcQuery(queryParams, apiState)}`,
      data.status === LIVE_STATUSES ? 60_000 : 180_000,
    );
    const matches = sortByKickoff(rows).slice(0, data.limit);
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
    const matchData = await api.apiFootballCached<FootballDataMatch>(apiState, `/matches/${data.matchId}`, 60_000);
    const match = matchData ? mapFixtureToMatch(matchData) : null;
    return { match };
  });

export const getHeroMatches = createServerFn({ method: "GET" })
  .inputValidator((d: { seasonId?: string }) => ({ seasonId: d.seasonId }))
  .handler(async ({ data }) => {
    const today = new Date().toISOString().split('T')[0];
    let targetDate = today;
    
    // 1. Get baseline data from D1 to quickly group by date
    const allMatches = await getMatchesFromD1({ seasonId: data.seasonId, limit: 1000 });
    const matchesByDate = new Map<string, ApiMatch[]>();
    for (const m of allMatches.matches) {
       const dateStr = m.utcDate.split('T')[0];
       if (!matchesByDate.has(dateStr)) matchesByDate.set(dateStr, []);
       matchesByDate.get(dateStr)!.push(m);
    }

    let selectedMatches = matchesByDate.get(today) || [];
    
    // 2. Fallback logic if nothing today
    if (selectedMatches.length === 0) {
      const upcomingMatches = allMatches.matches.filter(m => /SCHEDULED|TIMED|POSTPONED|CANCELED|SUSPENDED|TBD/i.test(m.status));
      if (upcomingMatches.length > 0) {
         upcomingMatches.sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());
         targetDate = upcomingMatches[0].utcDate.split('T')[0];
         selectedMatches = matchesByDate.get(targetDate) || [];
      } else {
         const finishedMatches = allMatches.matches.filter(m => /FINISHED|AWARDED/i.test(m.status));
         if (finishedMatches.length > 0) {
            finishedMatches.sort((a, b) => new Date(b.utcDate).getTime() - new Date(a.utcDate).getTime());
            targetDate = finishedMatches[0].utcDate.split('T')[0];
            selectedMatches = matchesByDate.get(targetDate) || [];
         }
      }
    }

    if (selectedMatches.length === 0) return { matches: [] };

    // 3. If LIVE_MODE is true, fetch fresh data for this specific targetDate
    if (LIVE_MODE) {
      const api = await getApiFootball();
      const apiState = api.createApiState();
      try {
        const rows = await api.apiFootballCached<any[]>(
          apiState,
          `/competitions/WC/matches?dateFrom=${targetDate}&dateTo=${targetDate}`,
          60_000
        );
        if (rows && rows.length > 0) {
          selectedMatches = rows;
        }
      } catch (e) {
        // Silently fallback to D1 matches
      }
    }

    // 4. Map type and Sort
    const resultMatches = selectedMatches.map(match => {
      let type: "live" | "upcoming" | "recent" = "upcoming";
      if (["IN_PLAY", "PAUSED"].includes(match.status)) {
         type = "live";
      } else if (["FINISHED", "AWARDED"].includes(match.status)) {
         type = "recent";
      }
      return { match, type };
    });

    resultMatches.sort((a, b) => {
      const typeRank = { live: 0, upcoming: 1, recent: 2 };
      if (typeRank[a.type] !== typeRank[b.type]) {
        return typeRank[a.type] - typeRank[b.type];
      }
      return new Date(a.match.utcDate).getTime() - new Date(b.match.utcDate).getTime();
    });

    return { matches: resultMatches };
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
    const upcoming = d1Data.matches.filter(m => /SCHEDULED|TIMED|POSTPONED|CANCELED|SUSPENDED|TBD/i.test(m.status));
    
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
    const rows = await api.apiFootballCached<any[]>(
      apiState,
      `/competitions/WC/matches?status=${LIVE_STATUSES}`,
      60_000,
    );
    const matches = sortByKickoff(rows).slice(0, data.limit);

    // Intercept and persist finished matches
    const finishedMatches = matches.filter(m => /FINISHED|AWARDED/i.test(m.status));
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
    const rows = await api.apiFootballCached<any[]>(
      apiState,
      `/competitions/WC/matches?status=${FINISHED_STATUSES}`,
      3_600_000,
    );
    const matches = sortByKickoff(rows)
      .reverse()
      .slice(0, data.limit);
    return { matches };
  });

export const getStandings = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; seasonId?: string } = {}) => ({
    competition: d.competition,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    // 1. Fetch stable historical baseline data from D1 first.
    const baseline = await getStandingsFromD1({ seasonId: data.seasonId });

    if (!LIVE_MODE) {
      return baseline;
    }

    const api = await getApiFootball();
    const apiState = api.createApiState();
    
    try {
      const rawStandings = await api.apiFootballCached<any[]>(
        apiState,
        `/competitions/WC/standings`,
        60_000,
      );

      const flatGroups: Array<{ group: string; table: ApiStanding[] }> = [];
      
      for (const groupRows of rawStandings) {
        if (groupRows.type !== "TOTAL") continue;
        const groupName = groupRows.group || "GROUP_A";
        const table: ApiStanding[] = groupRows.table.map((row: any) => ({
          position: row.position,
          team: {
            id: row.team.id,
            name: row.team.name,
            shortName: row.team.shortName || row.team.name,
            tla: row.team.tla || row.team.name.substring(0, 3).toUpperCase(),
            crest: row.team.crest || "",
          },
          playedGames: row.playedGames,
          won: row.won,
          draw: row.draw,
          lost: row.lost,
          points: row.points,
          goalsFor: row.goalsFor,
          goalsAgainst: row.goalsAgainst,
          goalDifference: row.goalDifference,
          form: row.form,
        }));
        flatGroups.push({ group: groupName, table });
      }

      if (flatGroups.length > 0) {
        const totalTable = flatGroups.flatMap((g) => g.table);
        return {
          groups: flatGroups,
          table: totalTable,
        };
      }
    } catch (err) {
      console.error("[getStandings] Live fetch failed, falling back to D1:", err);
    }
    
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
    const rows = await api.apiFootballCached<any[]>(
      apiState,
      `/competitions/WC/scorers?limit=${data.limit}`,
      3_600_000,
    );

    const scorers: ApiScorer[] = rows
      .map((row: any) => {
        if (!row.player || !row.team) return null;
        return {
          player: {
            id: row.player.id,
            name: row.player.name,
            nationality: row.player.nationality,
          },
          team: {
            id: row.team.id,
            name: row.team.name,
            tla: row.team.tla || row.team.name.substring(0, 3).toUpperCase(),
            crest: row.team.crest || "",
          },
          goals: row.goals ?? 0,
          assists: row.assists ?? null,
          playedMatches: row.playedMatches ?? null,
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
  .inputValidator((d: { competition?: string; seasonId?: string } = {}) => ({
    competition: d.competition,
    seasonId: d.seasonId,
  }))
  .handler(async ({ data }) => {
    if (!LIVE_MODE) {
      return getCompetitionTeamsFromD1({ seasonId: data.seasonId });
    }

    const api = await getApiFootball();
    const apiState = api.createApiState();
    const rows = await api.apiFootballCached<any[]>(
      apiState, 
      `/competitions/WC/teams`, 
      86_400_000
    );

    const teams: ApiTeam[] = rows.map((row: any) => ({
      id: row.id,
      name: row.name,
      shortName: row.shortName || row.name,
      tla: row.tla || row.name.slice(0, 3).toUpperCase(),
      crest: row.crest || "",
      venue: row.venue ?? undefined,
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
      // Fetch the full team profile from Football-Data.org
      const teamRes = await api.apiFootballCached<any>(apiState, `/teams/${teamBase.id}`, 86_400_000);
      
      if (teamRes) {
        if (teamRes.coach) {
           profile.coach = {
             name: teamRes.coach.name,
             nationality: teamRes.coach.nationality,
           };
        }

        if (teamRes.squad && teamRes.squad.length > 0) {
           profile.squad = teamRes.squad.map((p: any) => ({
             id: p.id,
             name: p.name,
             position: p.position || "Unknown",
             number: p.shirtNumber || 0,
             photo: ""
           }));
        }
      }
    } catch (e) {
      console.error("Failed to fetch team profile from Football-Data.org", e);
    }

    return profile;
  });

// ─────────────────────────────────────────────
// API-Football response mapper (used only when LIVE_MODE is on)
// ─────────────────────────────────────────────

function mapFixtureToMatch(row: FootballDataMatch): ApiMatch {
  return row as ApiMatch;
}
