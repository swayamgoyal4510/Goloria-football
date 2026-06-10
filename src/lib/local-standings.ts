import { WC_2026_GROUPS } from "@/data/wc2026-groups"; 
import type { ApiMatch } from "@/lib/football.functions";

export interface StandingRow {
  teamId: string;
  teamName: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export function computeGroupStandings(groupLetter: string, fixtures: ApiMatch[]): StandingRow[] {
  const groupId = `Group ${groupLetter}`;
  const group = WC_2026_GROUPS.find(g => g.id === groupLetter);
  if (!group) return [];

  const table: Record<string, StandingRow> = {};

  // 1. Initialize table with zeroes
  for (const team of group.teams) {
    table[team.id] = {
      teamId: team.id, teamName: team.name,
      played: 0, won: 0, drawn: 0, lost: 0,
      goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0,
    };
  }

  // 2. Process only finished matches with valid scores
  const playedFixtures = fixtures.filter(
    m => m.group === groupId &&
    m.score?.fullTime?.home !== null && m.score?.fullTime?.home !== undefined &&
    m.score?.fullTime?.away !== null && m.score?.fullTime?.away !== undefined &&
    (m.status === "FT" || m.status === "FINISHED" || m.status === "AET" || m.status === "PEN")
  );

  for (const m of playedFixtures) {
    const home = table[m.homeTeam.tla];
    const away = table[m.awayTeam.tla];
    if (!home || !away) continue;

    const hg = m.score.fullTime.home ?? 0;
    const ag = m.score.fullTime.away ?? 0;

    home.played++; away.played++;
    home.goalsFor += hg; home.goalsAgainst += ag;
    away.goalsFor += ag; away.goalsAgainst += hg;

    // 3. Apply standard tournament point rules
    if (hg > ag) { home.won++; home.points += 3; away.lost++; }
    else if (hg < ag) { away.won++; away.points += 3; home.lost++; }
    else { home.drawn++; home.points++; away.drawn++; away.points++; }
  }

  // 4. Calculate Goal Difference and Sort (Points -> GD -> GF)
  return Object.values(table)
    .map(r => ({ ...r, goalDifference: r.goalsFor - r.goalsAgainst }))
    .sort((a, b) =>
      b.points - a.points ||
      b.goalDifference - a.goalDifference ||
      b.goalsFor - a.goalsFor
    );
}
