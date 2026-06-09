import { WC_2026_FIXTURES } from "@/data/wc2026-fixtures"; 
import { WC_2026_GROUPS } from "@/data/wc2026-groups"; 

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

export function computeGroupStandings(groupLetter: string): StandingRow[] {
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
  const playedFixtures = WC_2026_FIXTURES.filter(
    m => m.group === groupId &&
    m.homeScore !== null &&
    m.awayScore !== null &&
    m.status === "FT"
  );

  for (const m of playedFixtures) {
    const home = table[m.homeTeam];
    const away = table[m.awayTeam];
    if (!home || !away) continue;

    const hg = m.homeScore ?? 0;
    const ag = m.awayScore ?? 0;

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
