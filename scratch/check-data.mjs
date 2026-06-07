import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const teamProfilesPath = path.join(__dirname, '../src/data/team-profiles.json');
const playersPath = path.join(__dirname, '../src/data/players.json');
const groupsPath = path.join(__dirname, '../src/data/wc2026-groups.ts');

const teamProfiles = JSON.parse(fs.readFileSync(teamProfilesPath, 'utf8'));
const players = JSON.parse(fs.readFileSync(playersPath, 'utf8'));

// Parse teams from wc2026-groups.ts manually
const groupsContent = fs.readFileSync(groupsPath, 'utf8');
const teamRegex = /\{ id: "([A-Z]+)", name: "([^"]+)" \}/g;
let match;
const allTeams = {};
while ((match = teamRegex.exec(groupsContent)) !== null) {
  allTeams[match[1]] = { id: match[1], name: match[2] };
}

console.log(`Found ${Object.keys(allTeams).length} teams in wc2026-groups.ts`);
console.log(`Found ${Object.keys(teamProfiles).length} teams in team-profiles.json`);
console.log(`Found ${players.length} players in players.json`);

// Let's also check if team profiles have squad or topPlayers
for (const code in teamProfiles) {
  console.log(`${code}: has squad? ${!!teamProfiles[code].squad}, has topPlayers? ${!!teamProfiles[code].topPlayers}`);
}
