import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const BASE = "https://api.football-data.org/v4";

async function api<T>(path: string): Promise<T> {
  const key = process.env.FOOTBALL_DATA_API_KEY;
  if (!key) throw new Error("FOOTBALL_DATA_API_KEY is not configured");
  const res = await fetch(`${BASE}${path}`, {
    headers: { "X-Auth-Token": key },
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`Football-Data ${res.status}: ${txt.slice(0, 200)}`);
  }
  return (await res.json()) as T;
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

// ---------- Server Functions ----------
const compInput = z.object({
  competition: z.string().default("CL"), // CL, PL, PD, BL1, FL1, SA, WC
});

export const getUpcomingMatches = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; limit?: number }) => ({
    competition: d.competition ?? "CL",
    limit: d.limit ?? 10,
  }))
  .handler(async ({ data }) => {
    const json = await api<{ matches: ApiMatch[] }>(
      `/competitions/${data.competition}/matches?status=SCHEDULED,TIMED`
    );
    const matches = (json.matches || [])
      .sort((a, b) => +new Date(a.utcDate) - +new Date(b.utcDate))
      .slice(0, data.limit);
    return { matches };
  });

export const getStandings = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string }) => ({
    competition: d.competition ?? "PL",
  }))
  .handler(async ({ data }) => {
    const json = await api<{
      competition: { name: string; code: string; emblem: string };
      season: { startDate: string; endDate: string; currentMatchday: number };
      standings: Array<{ type: string; group: string | null; table: ApiStanding[] }>;
    }>(`/competitions/${data.competition}/standings`);
    const total = json.standings.find((s) => s.type === "TOTAL") || json.standings[0];
    return {
      competition: json.competition,
      season: json.season,
      table: total?.table ?? [],
    };
  });

export const getScorers = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string; limit?: number }) => ({
    competition: d.competition ?? "PL",
    limit: d.limit ?? 10,
  }))
  .handler(async ({ data }) => {
    const json = await api<{ scorers: ApiScorer[]; competition: { name: string } }>(
      `/competitions/${data.competition}/scorers?limit=${data.limit}`
    );
    return { scorers: json.scorers || [], competition: json.competition };
  });

export const getCompetitionTeams = createServerFn({ method: "GET" })
  .inputValidator((d: { competition?: string }) => ({
    competition: d.competition ?? "PL",
  }))
  .handler(async ({ data }) => {
    const json = await api<{ teams: ApiTeam[]; competition: { name: string } }>(
      `/competitions/${data.competition}/teams`
    );
    return { teams: json.teams || [], competition: json.competition };
  });
