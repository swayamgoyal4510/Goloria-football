import fs from 'fs';
import path from 'path';

const years = [1998, 2002, 2006, 2010, 2014, 2018, 2022];
const files = years.map(y => `data/seed/wc-${y}.json`);

const results = [];
let allGood = true;

const globalTeamIds = new Set();
const globalCountryNames = new Set();
const dateFormats = new Set();
const stadiumNames = new Set();

const expectedSchema = {
  _meta: ['sourceUrl', 'verificationLevel', 'notes'],
  edition: ['year', 'host', 'startDate', 'endDate', 'winner', 'runnerUp', 'thirdPlace', 'goldenBoot', 'goldenBall', 'goldenGlove', 'totalGoals', 'totalAttendance'],
  team: ['id', 'name', 'shortName', 'tla', 'confederation'],
  match: ['stage', 'group', 'matchday', 'homeTeamId', 'awayTeamId', 'homeScore', 'awayScore', 'utcDate', 'venue', 'city', 'attendance', 'homePen', 'awayPen']
};

for (const file of files) {
  if (!fs.existsSync(file)) {
    console.log(`ERROR: Missing file ${file}`);
    allGood = false;
    continue;
  }
  
  const stats = fs.statSync(file);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  
  results.push({
    file,
    size: (stats.size / 1024).toFixed(2) + ' KB',
    year: data.edition.year,
    teamsCount: data.teams.length,
    matchesCount: data.matches.length,
    winner: data.edition.winner,
    runnerUp: data.edition.runnerUp
  });
  
  // Collect schemas
  for (const team of data.teams) {
    globalTeamIds.add(team.id);
    globalCountryNames.add(team.name);
  }
  
  for (const match of data.matches) {
    if (match.utcDate) dateFormats.add(match.utcDate.length === 20 && match.utcDate.endsWith('Z') ? 'ISO-8601' : 'Other');
    if (match.venue) stadiumNames.add(match.venue);
    
    // Check match fields
    const mKeys = Object.keys(match);
    // group, matchday, homePen, awayPen are optional depending on stage, but others should exist
  }
}

console.log(JSON.stringify({ results, dateFormats: Array.from(dateFormats) }, null, 2));
