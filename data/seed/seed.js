/**
 * D1 Seed Script — Football Intelligence Platform
 *
 * Reads data/seed/competitions.json and data/seed/wc-*.json,
 * generates a single SQL file, and executes it against the local D1 database.
 *
 * Usage:
 *   node data/seed/seed.js
 *
 * This script:
 *   1. Clears all existing data (idempotent re-runs)
 *   2. Inserts competitions
 *   3. Deduplicates and inserts all teams across all tournaments
 *   4. Inserts seasons (one per tournament edition)
 *   5. Inserts groups + standings
 *   6. Inserts matches with computed winner values
 *   7. Inserts players + player_stats from topScorers
 *   8. Writes seed.sql and executes via wrangler d1 execute
 */

import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SEED_DIR = __dirname;
const PROJECT_ROOT = path.resolve(__dirname, "../..");
const YEARS = [1998, 2002, 2006, 2010, 2014, 2018, 2022];

// ── Helpers ──────────────────────────────────────────────────────────────

/** Escape single quotes for SQL strings. */
function esc(val) {
  if (val === null || val === undefined) return "NULL";
  if (typeof val === "number") return String(val);
  return `'${String(val).replace(/'/g, "''")}'`;
}

/** Make a slug from a group name: "Group A" → "group-a" */
function groupSlug(seasonId, groupName) {
  return `${seasonId}-${groupName.toLowerCase().replace(/\s+/g, "-")}`;
}

/** Compute the winner field: 'HOME' | 'AWAY' | 'DRAW' | NULL */
function computeWinner(match) {
  if (match.homeScore === null || match.awayScore === null) return null;
  // For penalty shootouts, the winner is determined by pen scores
  if (match.homePen != null && match.awayPen != null) {
    if (match.homePen > match.awayPen) return "HOME";
    if (match.awayPen > match.homePen) return "AWAY";
    return "DRAW";
  }
  if (match.homeScore > match.awayScore) return "HOME";
  if (match.awayScore > match.homeScore) return "AWAY";
  return "DRAW";
}

/** Generate a match ID like 'wc-2022-group-a-1' or 'wc-2022-final' */
function matchId(seasonId, match, index) {
  const stage = match.stage.toLowerCase().replace(/_/g, "-");
  if (match.stage === "GROUP" && match.group) {
    const g = match.group.toLowerCase().replace(/\s+/g, "-");
    return `${seasonId}-${g}-m${match.matchday || 0}-${index}`;
  }
  return `${seasonId}-${stage}-${index}`;
}

// ── Main ─────────────────────────────────────────────────────────────────

console.log("🌱 Football Intelligence Platform — D1 Seeder");
console.log("──────────────────────────────────────────────");

const sql = [];

// Step 0: Clear all existing data (reverse dependency order)
sql.push("-- ═══ CLEAR EXISTING DATA ═══");
sql.push("DELETE FROM match_events;");
sql.push("DELETE FROM player_stats;");
sql.push("DELETE FROM players;");
sql.push("DELETE FROM matches;");
sql.push("DELETE FROM standings;");
sql.push("DELETE FROM groups;");
sql.push("DELETE FROM seasons;");
sql.push("DELETE FROM teams;");
sql.push("DELETE FROM competitions;");
sql.push("");

// Step 1: Insert competitions
sql.push("-- ═══ COMPETITIONS ═══");
const competitions = JSON.parse(
  fs.readFileSync(path.join(SEED_DIR, "competitions.json"), "utf8")
);
for (const c of competitions) {
  sql.push(
    `INSERT INTO competitions (id, name, short_name, code, type, region, emblem_url, accent_hsl) VALUES (${esc(c.id)}, ${esc(c.name)}, ${esc(c.shortName)}, ${esc(c.code)}, ${esc(c.type)}, ${esc(c.region)}, ${esc(c.emblemUrl)}, ${esc(c.accentHsl)});`
  );
}
sql.push("");

// Step 2: Collect all teams across all tournaments (deduplicate by id)
sql.push("-- ═══ TEAMS ═══");
const teamsMap = new Map();
const wcFiles = [];

for (const year of YEARS) {
  const filePath = path.join(SEED_DIR, `wc-${year}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  wcFiles.push({ year, data });

  for (const team of data.teams) {
    // Later tournament data takes precedence (more up-to-date names)
    teamsMap.set(team.id, team);
  }
}

for (const [id, t] of teamsMap) {
  sql.push(
    `INSERT INTO teams (id, name, short_name, tla, type, country, confederation) VALUES (${esc(id)}, ${esc(t.name)}, ${esc(t.shortName)}, ${esc(t.tla)}, 'NATIONAL', ${esc(t.name)}, ${esc(t.confederation)});`
  );
}
sql.push("");
console.log(`✅ ${teamsMap.size} unique teams collected`);

// Step 3–6: Process each tournament
let totalMatches = 0;
let totalGroups = 0;
let totalStandings = 0;
let totalPlayers = 0;

for (const { year, data } of wcFiles) {
  const seasonId = `wc-${year}`;
  const ed = data.edition;

  sql.push(`-- ═══ ${year} FIFA WORLD CUP ═══`);

  // Season
  sql.push(
    `INSERT INTO seasons (id, competition_id, label, year, start_date, end_date, host_country, winner_team_id, runner_up_id, third_place_id, golden_boot, golden_ball, golden_glove, total_goals, total_matches, total_attendance, is_current) VALUES (${esc(seasonId)}, 'world-cup', ${esc(String(year))}, ${year}, ${esc(ed.startDate)}, ${esc(ed.endDate)}, ${esc(ed.host)}, ${esc(ed.winner)}, ${esc(ed.runnerUp)}, ${esc(ed.thirdPlace)}, ${esc(ed.goldenBoot)}, ${esc(ed.goldenBall)}, ${esc(ed.goldenGlove)}, ${esc(ed.totalGoals)}, 64, ${esc(ed.totalAttendance)}, 0);`
  );

  // Groups
  for (let gi = 0; gi < data.groups.length; gi++) {
    const group = data.groups[gi];
    const gId = groupSlug(seasonId, group.name);
    sql.push(
      `INSERT INTO groups (id, season_id, name, sort_order) VALUES (${esc(gId)}, ${esc(seasonId)}, ${esc(group.name)}, ${gi});`
    );
    totalGroups++;

    // Standings
    for (const s of group.standings) {
      const sId = `${gId}-${s.teamId}`;
      sql.push(
        `INSERT INTO standings (id, group_id, season_id, team_id, position, played, won, drawn, lost, goals_for, goals_against, goal_difference, points) VALUES (${esc(sId)}, ${esc(gId)}, ${esc(seasonId)}, ${esc(s.teamId)}, ${s.position}, ${s.played}, ${s.won}, ${s.drawn}, ${s.lost}, ${s.goalsFor}, ${s.goalsAgainst}, ${s.goalDifference}, ${s.points});`
      );
      totalStandings++;
    }
  }

  // Matches
  // We need a counter per stage to generate unique IDs
  const stageCounters = {};
  for (let mi = 0; mi < data.matches.length; mi++) {
    const m = data.matches[mi];
    const stage = m.stage;
    stageCounters[stage] = (stageCounters[stage] || 0) + 1;
    const mId = matchId(seasonId, m, stageCounters[stage]);
    const groupId =
      m.stage === "GROUP" && m.group
        ? groupSlug(seasonId, m.group)
        : null;
    const winner = computeWinner(m);

    sql.push(
      `INSERT INTO matches (id, season_id, stage, group_id, matchday, home_team_id, away_team_id, home_score, away_score, home_pen, away_pen, winner, status, utc_date, venue, city, attendance) VALUES (${esc(mId)}, ${esc(seasonId)}, ${esc(stage)}, ${esc(groupId)}, ${esc(m.matchday ?? null)}, ${esc(m.homeTeamId)}, ${esc(m.awayTeamId)}, ${esc(m.homeScore)}, ${esc(m.awayScore)}, ${esc(m.homePen ?? null)}, ${esc(m.awayPen ?? null)}, ${esc(winner)}, 'FINISHED', ${esc(m.utcDate)}, ${esc(m.venue)}, ${esc(m.city)}, ${esc(m.attendance ?? null)});`
    );
    totalMatches++;
  }

  // Players + Player Stats (from topScorers)
  if (data.topScorers) {
    for (const scorer of data.topScorers) {
      // Insert player if not already inserted (dedup via INSERT OR IGNORE)
      sql.push(
        `INSERT OR IGNORE INTO players (id, name, nationality) VALUES (${esc(scorer.playerId)}, ${esc(scorer.playerName)}, ${esc(scorer.nationality)});`
      );
      totalPlayers++;

      const psId = `${seasonId}-${scorer.playerId}`;
      sql.push(
        `INSERT INTO player_stats (id, season_id, player_id, team_id, appearances, goals, assists) VALUES (${esc(psId)}, ${esc(seasonId)}, ${esc(scorer.playerId)}, ${esc(scorer.teamId)}, ${esc(scorer.appearances ?? 0)}, ${esc(scorer.goals)}, ${esc(scorer.assists ?? 0)});`
      );
    }
  }

  sql.push("");
  console.log(`✅ WC ${year}: groups=${data.groups.length}, matches=${data.matches.length}, scorers=${data.topScorers?.length || 0}`);
}

// Write SQL file
const sqlContent = sql.join("\n");
const sqlPath = path.join(SEED_DIR, "seed.sql");
fs.writeFileSync(sqlPath, sqlContent, "utf8");
console.log("");
console.log(`📄 Generated ${sqlPath}`);
console.log(`   ${sql.length} SQL statements`);
console.log(`   ${teamsMap.size} teams, ${totalGroups} groups, ${totalStandings} standings, ${totalMatches} matches, ${totalPlayers} player entries`);
console.log("");

// Execute against local D1
console.log("🚀 Executing against local D1...");
try {
  execSync(
    `npx wrangler d1 execute football-intelligence --local --file=data/seed/seed.sql`,
    { cwd: PROJECT_ROOT, stdio: "inherit" }
  );
  console.log("");
  console.log("✅ D1 seeding complete!");
} catch (err) {
  console.error("❌ D1 execution failed:", err.message);
  console.error("   You can manually run: npx wrangler d1 execute football-intelligence --local --file=data/seed/seed.sql");
  process.exit(1);
}
