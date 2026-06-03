const fs = require('fs');
const path = require('path');

// A quick and dirty regex to extract the PLAYERS array from players.ts
const playersFile = fs.readFileSync(path.join(__dirname, 'src/lib/players.ts'), 'utf-8');
const match = playersFile.match(/export const PLAYERS: Player\[\] = (\[[\s\S]*?\]);/);
if (match) {
  let arrStr = match[1];
  // evaluate the string safely to get the array
  const playersArr = eval(`(${arrStr})`);
  
  const formattedPlayers = playersArr.map(p => ({
    id: p.id,
    name: p.name,
    country: p.team,
    position: p.position,
    era: p.isMajor ? '2000s' : 'Historic', // dummy value
    worldCups: [2010, 2014, 2018], // dummy value
    image: p.imageUrl || null,
    isMajor: !!p.isMajor
  }));

  fs.writeFileSync(path.join(__dirname, 'src/data/players.json'), JSON.stringify(formattedPlayers, null, 2));
  console.log("Written to src/data/players.json");
} else {
  console.log("Could not find PLAYERS array in src/lib/players.ts");
}
