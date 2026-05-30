import fs from 'fs';

async function run() {
  console.log('Fetching matches.csv...');
  const res = await fetch('https://raw.githubusercontent.com/jfjelstul/worldcup/master/data-csv/matches.csv');
  const text = await res.text();
  const lines = text.split('\n');
  const headers = lines[0].split(',');
  
  function getIdx(name) { return headers.indexOf(name); }
  
  const tourIdx = getIdx('tournament_name');
  const hTeamIdx = getIdx('home_team_name');
  const aTeamIdx = getIdx('away_team_name');
  const hScoreIdx = getIdx('home_team_score');
  const aScoreIdx = getIdx('away_team_score');
  const dateIdx = getIdx('match_date');
  const timeIdx = getIdx('match_time');
  const stadiumIdx = getIdx('stadium_name');
  const cityIdx = getIdx('city_name');
  
  const matchesByTour = {};
  for(let i=1; i<lines.length; i++) {
    if(!lines[i].trim()) continue;
    // Simple split is risky if there are quotes, let's use a simple CSV regex if needed, but jfjelstul usually uses no quotes or simple ones
    let parts = lines[i].split(',');
    // If length > headers, there's a comma in the string, let's just do a proper regex split
    parts = lines[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
    for(let j=0; j<parts.length; j++) parts[j] = parts[j].replace(/^"|"$/g, '');

    const tName = parts[tourIdx];
    if(!tName) continue;
    
    if(!matchesByTour[tName]) matchesByTour[tName] = [];
    matchesByTour[tName].push({
      home_team: parts[hTeamIdx],
      away_team: parts[aTeamIdx],
      home_score: parseInt(parts[hScoreIdx], 10),
      away_score: parseInt(parts[aScoreIdx], 10),
      date: parts[dateIdx],
      time: parts[timeIdx],
      stadium: parts[stadiumIdx],
      city: parts[cityIdx]
    });
  }
  
  const years = [2006, 2010, 2014, 2018, 2022];
  
  const teamMapping = {
    "United States": "United States", // check aliases
    "Korea Republic": "South Korea",
    "Côte d'Ivoire": "Ivory Coast",
    "Iran": "Iran", // some sources use "IR Iran"
    "China PR": "China",
    "Korea DPR": "North Korea"
  };
  
  function normalizeTeam(name) {
    if (name === "Korea Republic") return "South Korea";
    if (name === "Côte d'Ivoire") return "Ivory Coast";
    if (name === "Korea DPR") return "North Korea";
    if (name === "IR Iran") return "Iran";
    return name;
  }

  for (const year of years) {
    const tName = `${year} FIFA Men's World Cup`;
    const csvMatches = matchesByTour[tName] || [];
    
    const filePath = `data/seed/wc-${year}.json`;
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    for (const match of data.matches) {
       // if (match.homeScore !== null && match.awayScore !== null) continue;
       
       const hTeam = data.teams.find(t => t.id === match.homeTeamId).name;
       const aTeam = data.teams.find(t => t.id === match.awayTeamId).name;
       
       const found = csvMatches.find(c => 
         (normalizeTeam(c.home_team) === hTeam && normalizeTeam(c.away_team) === aTeam) ||
         (normalizeTeam(c.home_team) === aTeam && normalizeTeam(c.away_team) === hTeam)
       );
       
       if (found) {
         const isHomeMatched = normalizeTeam(found.home_team) === hTeam;
         
         if (match.homeScore === null || match.awayScore === null) {
           match.homeScore = isHomeMatched ? found.home_score : found.away_score;
           match.awayScore = isHomeMatched ? found.away_score : found.home_score;
         }
         
         if (match.venue === null) {
           match.venue = found.stadium;
           match.city = found.city;
         }
         
         if (match.utcDate === null || match.utcDate.endsWith('T00:00:00Z')) {
           let time = found.time === "not applicable" || !found.time ? "00:00:00" : found.time;
           if (time.length === 5) time = time + ":00"; // HH:MM -> HH:MM:SS
           match.utcDate = `${found.date}T${time}Z`;
         }
       } else {
         console.log(`Could not find match in CSV for ${year}: ${hTeam} vs ${aTeam}`);
       }
    }
    
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    console.log(`Updated ${filePath}`);
  }
}
run();
