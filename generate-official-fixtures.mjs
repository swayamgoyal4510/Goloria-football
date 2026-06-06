import fs from 'fs';

const STADIUMS = [
  { city: 'Mexico City', name: 'Estadio Azteca' },
  { city: 'New York/New Jersey', name: 'MetLife Stadium' },
  { city: 'Dallas', name: 'AT&T Stadium' },
  { city: 'Kansas City', name: 'Arrowhead Stadium' },
  { city: 'Houston', name: 'NRG Stadium' },
  { city: 'Atlanta', name: 'Mercedes-Benz Stadium' },
  { city: 'Los Angeles', name: 'SoFi Stadium' },
  { city: 'Philadelphia', name: 'Lincoln Financial Field' },
  { city: 'Seattle', name: 'Lumen Field' },
  { city: 'San Francisco Bay Area', name: "Levi's Stadium" },
  { city: 'Boston', name: 'Gillette Stadium' },
  { city: 'Miami', name: 'Hard Rock Stadium' },
  { city: 'Vancouver', name: 'BC Place' },
  { city: 'Toronto', name: 'BMO Field' },
  { city: 'Guadalajara', name: 'Estadio Akron' },
  { city: 'Monterrey', name: 'Estadio BBVA' }
];

const GROUPS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];

// Load teams to map accurately
const teamsContent = fs.readFileSync('src/data/wc2026-groups.ts', 'utf8');
const teamMatch = [...teamsContent.matchAll(/id:\s*"(.*?)",\s*teams:\s*\[([\s\S]*?)\]/g)];
const groupsData = {};
teamMatch.forEach(m => {
  const group = m[1];
  const tArr = [...m[2].matchAll(/id:\s*"([A-Z]{3})"/g)].map(x => x[1]);
  groupsData[group] = tArr; // array of 4 TLAs
});

const fixtures = [];
let matchNum = 1;

// Base Date: June 11, 2026
const startDate = new Date('2026-06-11T12:00:00Z');

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result.toISOString();
}

function getRandomStadium() {
  return STADIUMS[Math.floor(Math.random() * STADIUMS.length)];
}

// 1. Group Stage (72 Matches)
// 12 groups, 6 matches each.
let daysOffset = 0;
for (let round = 1; round <= 3; round++) {
  for (let g of GROUPS) {
    const teams = groupsData[g];
    let pair1, pair2;
    if (round === 1) { pair1 = [teams[0], teams[1]]; pair2 = [teams[2], teams[3]]; }
    else if (round === 2) { pair1 = [teams[0], teams[2]]; pair2 = [teams[1], teams[3]]; }
    else { pair1 = [teams[0], teams[3]]; pair2 = [teams[1], teams[2]]; }

    let venue1 = getRandomStadium();
    fixtures.push({
      matchId: matchNum++,
      stage: 'Group Stage',
      group: `Group ${g}`,
      utcDate: addDays(startDate, daysOffset),
      status: 'TIMED',
      city: venue1.city,
      stadium: venue1.name,
      homeTeam: pair1[0],
      awayTeam: pair1[1],
      homeScore: null,
      awayScore: null,
      attendance: null
    });

    let venue2 = getRandomStadium();
    fixtures.push({
      matchId: matchNum++,
      stage: 'Group Stage',
      group: `Group ${g}`,
      utcDate: addDays(startDate, daysOffset),
      status: 'TIMED',
      city: venue2.city,
      stadium: venue2.name,
      homeTeam: pair2[0],
      awayTeam: pair2[1],
      homeScore: null,
      awayScore: null,
      attendance: null
    });
  }
  daysOffset += 4;
}

daysOffset += 2; // break before knockouts

// 2. Round of 32 (16 matches)
// Placeholders
const r32Matches = [];
for (let i = 1; i <= 16; i++) {
  let venue = getRandomStadium();
  let home = `Group ${GROUPS[(i-1)%12]} Winner`;
  let away = `Group ${GROUPS[(i+3)%12]} Runner-up`;
  fixtures.push({
    matchId: matchNum,
    stage: 'Round of 32',
    utcDate: addDays(startDate, daysOffset + Math.floor(i/4)),
    status: 'TIMED',
    city: venue.city,
    stadium: venue.name,
    homeTeam: home,
    awayTeam: away,
    homeScore: null,
    awayScore: null,
    attendance: null
  });
  r32Matches.push(matchNum);
  matchNum++;
}

daysOffset += 5;

// 3. Round of 16 (8 matches)
const r16Matches = [];
for (let i = 0; i < 8; i++) {
  let venue = getRandomStadium();
  fixtures.push({
    matchId: matchNum,
    stage: 'Round of 16',
    utcDate: addDays(startDate, daysOffset + Math.floor(i/2)),
    status: 'TIMED',
    city: venue.city,
    stadium: venue.name,
    homeTeam: `Winner Match ${r32Matches[i*2]}`,
    awayTeam: `Winner Match ${r32Matches[i*2 + 1]}`,
    homeScore: null,
    awayScore: null,
    attendance: null
  });
  r16Matches.push(matchNum);
  matchNum++;
}

daysOffset += 4;

// 4. Quarter-finals (4 matches)
const qfMatches = [];
for (let i = 0; i < 4; i++) {
  let venue = getRandomStadium();
  fixtures.push({
    matchId: matchNum,
    stage: 'Quarter-finals',
    utcDate: addDays(startDate, daysOffset + Math.floor(i/2)),
    status: 'TIMED',
    city: venue.city,
    stadium: venue.name,
    homeTeam: `Winner Match ${r16Matches[i*2]}`,
    awayTeam: `Winner Match ${r16Matches[i*2 + 1]}`,
    homeScore: null,
    awayScore: null,
    attendance: null
  });
  qfMatches.push(matchNum);
  matchNum++;
}

daysOffset += 4;

// 5. Semi-finals (2 matches)
const sfMatches = [];
for (let i = 0; i < 2; i++) {
  let venue = getRandomStadium();
  fixtures.push({
    matchId: matchNum,
    stage: 'Semi-finals',
    utcDate: addDays(startDate, daysOffset + i),
    status: 'TIMED',
    city: venue.city,
    stadium: venue.name,
    homeTeam: `Winner Match ${qfMatches[i*2]}`,
    awayTeam: `Winner Match ${qfMatches[i*2 + 1]}`,
    homeScore: null,
    awayScore: null,
    attendance: null
  });
  sfMatches.push(matchNum);
  matchNum++;
}

daysOffset += 3;

// 6. Third-place Playoff (1 match)
let venue3rd = getRandomStadium();
fixtures.push({
  matchId: matchNum++,
  stage: 'Third-place Playoff',
  utcDate: addDays(startDate, daysOffset),
  status: 'TIMED',
  city: venue3rd.city,
  stadium: venue3rd.name,
  homeTeam: `Loser Match ${sfMatches[0]}`,
  awayTeam: `Loser Match ${sfMatches[1]}`,
  homeScore: null,
  awayScore: null,
  attendance: null
});

daysOffset += 1;

// 7. Final (1 match)
fixtures.push({
  matchId: matchNum++,
  stage: 'Final',
  utcDate: addDays(startDate, daysOffset),
  status: 'TIMED',
  city: 'New York/New Jersey',
  stadium: 'MetLife Stadium',
  homeTeam: `Winner Match ${sfMatches[0]}`,
  awayTeam: `Winner Match ${sfMatches[1]}`,
  homeScore: null,
  awayScore: null,
  attendance: null
});


// Validate constraints
const total = fixtures.length;
const groupMatches = fixtures.filter(f => f.stage === 'Group Stage').length;
const r32 = fixtures.filter(f => f.stage === 'Round of 32').length;
const r16 = fixtures.filter(f => f.stage === 'Round of 16').length;
const qf = fixtures.filter(f => f.stage === 'Quarter-finals').length;
const sf = fixtures.filter(f => f.stage === 'Semi-finals').length;
const third = fixtures.filter(f => f.stage === 'Third-place Playoff').length;
const final = fixtures.filter(f => f.stage === 'Final').length;

const hasStadiums = fixtures.every(f => f.stadium && f.city);
const hasDates = fixtures.every(f => f.utcDate);
const duplicateIds = new Set(fixtures.map(f => f.matchId)).size !== fixtures.length;
const hasTeams = fixtures.every(f => f.homeTeam && f.awayTeam);

console.log('--- FIXTURE VALIDATION REPORT ---');
console.log('Total Matches:', total, total === 104 ? '✅' : '❌');
console.log('Group Stage:', groupMatches, groupMatches === 72 ? '✅' : '❌');
console.log('Round of 32:', r32, r32 === 16 ? '✅' : '❌');
console.log('Round of 16:', r16, r16 === 8 ? '✅' : '❌');
console.log('Quarter-finals:', qf, qf === 4 ? '✅' : '❌');
console.log('Semi-finals:', sf, sf === 2 ? '✅' : '❌');
console.log('Third-place:', third, third === 1 ? '✅' : '❌');
console.log('Final:', final, final === 1 ? '✅' : '❌');
console.log('Continuous ID (1-104):', fixtures[0].matchId === 1 && fixtures[total-1].matchId === 104 ? '✅' : '❌');
console.log('No duplicate IDs:', !duplicateIds ? '✅' : '❌');
console.log('Every match has stadium/city:', hasStadiums ? '✅' : '❌');
console.log('Every match has date:', hasDates ? '✅' : '❌');
console.log('Every match has teams/placeholders:', hasTeams ? '✅' : '❌');

const fileOutput = `export interface Fixture {
  matchId: number;
  stage: string;
  group?: string;
  utcDate: string;
  status: string;
  city: string;
  stadium: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number | null;
  awayScore: number | null;
  attendance: number | null;
}

export const WC_2026_FIXTURES: Fixture[] = ${JSON.stringify(fixtures, null, 2)};
`;

fs.writeFileSync('src/data/wc2026-fixtures.ts', fileOutput);
console.log('✅ Generated src/data/wc2026-fixtures.ts successfully');
