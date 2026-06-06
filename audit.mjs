import fs from 'fs';

const teamsContent = fs.readFileSync('src/lib/teams.ts', 'utf8');
const flagMapperContent = fs.readFileSync('src/lib/flag-mapper.ts', 'utf8');

const isoMatches = [...flagMapperContent.matchAll(/([A-Z]{3}):\s*["']([^"']+)["']/g)];
const isoMap = {};
isoMatches.forEach(m => isoMap[m[1]] = m[2]);

const teamMatches = [...teamsContent.matchAll(/name:\s*["']([^"']+)["'],\s*code:\s*["']([A-Z]{3})["']/g)];
const teams = teamMatches.map(m => ({ name: m[1], code: m[2] }));

let missing = [];
teams.forEach(t => {
  if (!isoMap[t.code]) {
    missing.push(t);
  }
});

console.log('Total teams:', teams.length);
console.log('Total mapped ISO codes:', Object.keys(isoMap).length);
console.log('Missing ISO mappings for teams:', missing);
