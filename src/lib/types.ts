/**
 * Shared TypeScript types for the Football Intelligence Platform.
 *
 * These types represent the D1 database row shapes and the normalised
 * data structures used across server functions and UI components.
 *
 * Organised into sections:
 *   - D1 Row Types      → raw rows returned from D1 queries
 *   - Domain Types      → normalised shapes used in components
 *   - Seed File Types   → structure of JSON seed files in data/seed/
 *   - Competition Types → extensible competition registry types
 */

// ─────────────────────────────────────────────
// D1 Row Types
// ─────────────────────────────────────────────

export type CompetitionRow = {
  id: string;
  name: string;
  short_name: string;
  code: string;
  type: "TOURNAMENT" | "LEAGUE" | "CUP";
  region: string | null;
  emblem_url: string | null;
  accent_hsl: string | null;
  created_at: string;
};

export type SeasonRow = {
  id: string;
  competition_id: string;
  label: string;
  year: number;
  start_date: string | null;
  end_date: string | null;
  host_country: string | null;
  winner_team_id: string | null;
  runner_up_id: string | null;
  third_place_id: string | null;
  golden_boot: string | null;
  golden_ball: string | null;
  golden_glove: string | null;
  total_goals: number | null;
  total_matches: number | null;
  total_attendance: number | null;
  is_current: number;
  created_at: string;
};

export type TeamRow = {
  id: string;
  name: string;
  short_name: string;
  tla: string;
  type: "NATIONAL" | "CLUB";
  country: string | null;
  crest_url: string | null;
  confederation: string | null;
  founded: number | null;
  venue: string | null;
  coach: string | null;
  created_at: string;
};

export type GroupRow = {
  id: string;
  season_id: string;
  name: string;
  sort_order: number;
};

export type StandingRow = {
  id: string;
  group_id: string;
  season_id: string;
  team_id: string;
  position: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goals_for: number;
  goals_against: number;
  goal_difference: number;
  points: number;
  form: string | null;
};

export type MatchRow = {
  id: string;
  season_id: string;
  stage: MatchStage;
  group_id: string | null;
  matchday: number | null;
  home_team_id: string;
  away_team_id: string;
  home_score: number | null;
  away_score: number | null;
  home_pen: number | null;
  away_pen: number | null;
  winner: "HOME" | "AWAY" | "DRAW" | null;
  status: MatchStatus;
  utc_date: string;
  venue: string | null;
  city: string | null;
  attendance: number | null;
  referee: string | null;
  created_at: string;
};

export type PlayerRow = {
  id: string;
  name: string;
  nationality: string | null;
  position: string | null;
  birth_date: string | null;
  created_at: string;
};

export type PlayerStatRow = {
  id: string;
  season_id: string;
  player_id: string;
  team_id: string;
  appearances: number;
  goals: number;
  assists: number;
  yellow_cards: number;
  red_cards: number;
  minutes: number;
};

export type MatchEventRow = {
  id: string;
  match_id: string;
  minute: number;
  extra_minute: number | null;
  type: MatchEventType;
  player_id: string | null;
  assist_player_id: string | null;
  team_id: string;
  detail: string | null;
};

// ─────────────────────────────────────────────
// Enums / Union Types
// ─────────────────────────────────────────────

export type MatchStage =
  | "GROUP"
  | "ROUND_OF_16"
  | "QUARTER_FINAL"
  | "SEMI_FINAL"
  | "THIRD_PLACE"
  | "FINAL";

export type MatchStatus = "FINISHED" | "SCHEDULED" | "LIVE" | "POSTPONED";

export type MatchEventType =
  | "GOAL"
  | "OWN_GOAL"
  | "PENALTY_GOAL"
  | "PENALTY_MISS"
  | "YELLOW"
  | "RED"
  | "RED_YELLOW"
  | "SUB_IN"
  | "SUB_OUT";

export type Confederation =
  | "UEFA"
  | "CONMEBOL"
  | "CONCACAF"
  | "CAF"
  | "AFC"
  | "OFC";

// ─────────────────────────────────────────────
// Domain Types (used in components + server fn returns)
// ─────────────────────────────────────────────

export type Team = {
  id: string;
  name: string;
  shortName: string;
  tla: string;
  crestUrl: string | null;
  country: string | null;
  confederation: string | null;
};

export type StandingEntry = {
  position: number;
  team: Team;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: string | null;
};

export type Group = {
  id: string;
  name: string;
  sortOrder: number;
  table: StandingEntry[];
};

export type Match = {
  id: string;
  seasonId: string;
  stage: MatchStage;
  stageLabel: string;
  group: string | null;
  matchday: number | null;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: number | null;
  awayScore: number | null;
  homePen: number | null;
  awayPen: number | null;
  winner: "HOME" | "AWAY" | "DRAW" | null;
  status: MatchStatus;
  utcDate: string;
  venue: string | null;
  city: string | null;
  attendance: number | null;
};

export type PlayerStat = {
  rank: number;
  player: {
    id: string;
    name: string;
    nationality: string | null;
    position: string | null;
  };
  team: Team;
  goals: number;
  assists: number;
  appearances: number;
  minutes: number;
};

export type WcEdition = {
  seasonId: string;
  year: number;
  label: string;
  host: string | null;
  startDate: string | null;
  endDate: string | null;
  winner: Team | null;
  runnerUp: Team | null;
  thirdPlace: Team | null;
  goldenBoot: string | null;
  goldenBall: string | null;
  goldenGlove: string | null;
  totalGoals: number | null;
  totalMatches: number | null;
  totalAttendance: number | null;
};

export type TeamProfile = {
  team: Team;
  appearances: WcAppearance[];
  allTimeRecord: {
    played: number;
    won: number;
    drawn: number;
    lost: number;
    goalsFor: number;
    goalsAgainst: number;
  };
  bestFinish: string | null;
  titlesWon: number;
};

export type WcAppearance = {
  year: number;
  seasonId: string;
  host: string | null;
  groupFinish: number | null;
  knockoutStage: string | null;
  result: string; // 'Winner', 'Runner-up', 'Semi-final', 'Quarter-final', 'Round of 16', 'Group Stage'
};

// ─────────────────────────────────────────────
// Seed File Types (data/seed/*.json)
// ─────────────────────────────────────────────

export type SeedTeam = {
  id: string;
  name: string;
  shortName: string;
  tla: string;
  confederation: string;
  crestUrl?: string;
};

export type SeedStanding = {
  teamId: string;
  position: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
};

export type SeedGroup = {
  name: string;
  standings: SeedStanding[];
};

export type SeedMatch = {
  stage: MatchStage;
  group?: string;
  matchday?: number;
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number;
  awayScore: number;
  homePen?: number;
  awayPen?: number;
  utcDate: string;
  venue: string;
  city: string;
  attendance?: number;
};

export type SeedScorer = {
  playerId: string;
  playerName: string;
  nationality: string;
  teamId: string;
  goals: number;
  assists: number;
  appearances: number;
};

export type WcSeedFile = {
  edition: {
    year: number;
    host: string;
    startDate: string;
    endDate: string;
    winner: string;
    runnerUp: string;
    thirdPlace: string;
    goldenBoot: string;
    goldenBall: string;
    goldenGlove: string;
    totalGoals: number;
    totalAttendance: number;
  };
  teams: SeedTeam[];
  groups: SeedGroup[];
  matches: SeedMatch[];
  topScorers: SeedScorer[];
};
