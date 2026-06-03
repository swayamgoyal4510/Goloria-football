const fs = require('fs');

const legends = [
  { id: 'pele', name: 'Pelé', team: 'Brazil', position: 'FW', apps: 4, achievements: '3x World Cup Winner', desc: 'Universally acclaimed as the King of Football, the only player to win three World Cups.' },
  { id: 'maradona', name: 'Diego Maradona', team: 'Argentina', position: 'AM', apps: 4, achievements: 'World Cup Winner, Golden Ball', desc: 'Achieved legendary status for his transcendent, almost single-handed triumph in 1986.' },
  { id: 'messi', name: 'Lionel Messi', team: 'Argentina', position: 'FW', apps: 5, achievements: 'World Cup Winner, 2x Golden Ball', desc: 'Crowned his spectacular career with a fairytale victory in 2022, carrying the weight of a nation.' },
  { id: 'ronaldo9', name: 'Ronaldo Nazário', team: 'Brazil', position: 'ST', apps: 4, achievements: '2x World Cup Winner, Golden Boot', desc: 'A phenomenon who overcame severe knee injuries to score both goals in the 2002 Final.' },
  { id: 'klose', name: 'Miroslav Klose', team: 'Germany', position: 'ST', apps: 4, achievements: 'World Cup Winner, All-Time Top Scorer', desc: 'A supreme poacher whose goalscoring consistency across four tournaments broke the all-time record.' },
  { id: 'beckenbauer', name: 'Franz Beckenbauer', team: 'Germany', position: 'SW', apps: 3, achievements: 'World Cup Winner as Player & Manager', desc: 'Der Kaiser defined the modern sweeper role and became synonymous with German dominance.' },
  { id: 'zidane', name: 'Zinedine Zidane', team: 'France', position: 'AM', apps: 3, achievements: 'World Cup Winner, Golden Ball', desc: 'A generational playmaker known for his elegance, vision, and historic Final performances.' },
  { id: 'cruyff', name: 'Johan Cruyff', team: 'Netherlands', position: 'FW', apps: 1, achievements: 'Golden Ball', desc: 'The brilliant conductor of Total Football who revolutionized football philosophy in 1974.' },
  { id: 'garrincha', name: 'Garrincha', team: 'Brazil', position: 'RW', apps: 3, achievements: '2x World Cup Winner, Golden Ball', desc: 'The joy of the people, who single-handedly guided Brazil to the 1962 title after Pelé\'s injury.' },
  { id: 'jairzinho', name: 'Jairzinho', team: 'Brazil', position: 'RW', apps: 3, achievements: 'World Cup Winner', desc: 'The Hurricane, famously scoring in every single match of Brazil\'s flawless 1970 campaign.' },
  { id: 'rossi', name: 'Paolo Rossi', team: 'Italy', position: 'ST', apps: 3, achievements: 'World Cup Winner, Golden Boot, Golden Ball', desc: 'The hero of Spain \'82, whose goals against Brazil, Poland, and West Germany secured Italy\'s third star.' },
  { id: 'cafu', name: 'Cafu', team: 'Brazil', position: 'RB', apps: 4, achievements: '2x World Cup Winner', desc: 'The only male player in history to appear in three consecutive World Cup Finals.' },
  { id: 'matthaus', name: 'Lothar Matthäus', team: 'Germany', position: 'CM', apps: 5, achievements: 'World Cup Winner, Silver Ball', desc: 'A midfield dynamo whose longevity and leadership culminated in captaining the 1990 champions.' },
  { id: 'romario', name: 'Romário', team: 'Brazil', position: 'ST', apps: 2, achievements: 'World Cup Winner, Golden Ball', desc: 'The penalty-box genius who powered Brazil to the 1994 title with his clinical finishing.' },
  { id: 'rivaldo', name: 'Rivaldo', team: 'Brazil', position: 'AM', apps: 2, achievements: 'World Cup Winner, Silver Boot', desc: 'The creative heartbeat of the 2002 champions, combining spectacular skill with crucial goals.' },
  { id: 'dunga', name: 'Dunga', team: 'Brazil', position: 'DM', apps: 3, achievements: 'World Cup Winner', desc: 'The fierce, pragmatic captain who lifted the 1994 trophy, redefining Brazilian midfield grit.' },
  { id: 'iniesta', name: 'Andrés Iniesta', team: 'Spain', position: 'CM', apps: 4, achievements: 'World Cup Winner', desc: 'Scored the dramatic extra-time winner in 2010 to give Spain its first-ever World Cup.' },
  { id: 'xavi', name: 'Xavi', team: 'Spain', position: 'CM', apps: 4, achievements: 'World Cup Winner', desc: 'The metronomic pass-master who orchestrated Spain\'s tiki-taka dominance.' },
  { id: 'cannavaro', name: 'Fabio Cannavaro', team: 'Italy', position: 'CB', apps: 4, achievements: 'World Cup Winner, Silver Ball', desc: 'Captained Italy to 2006 glory with arguably the greatest defensive tournament performance in history.' },
  { id: 'baggio', name: 'Roberto Baggio', team: 'Italy', position: 'FW', apps: 3, achievements: 'Silver Ball', desc: 'The Divine Ponytail, whose brilliance dragged Italy to the 1994 Final before a heartbreaking penalty miss.' },
  { id: 'modric', name: 'Luka Modrić', team: 'Croatia', position: 'CM', apps: 4, achievements: 'Golden Ball, Bronze Ball', desc: 'The relentless maestro who inspired a nation of four million to back-to-back deep tournament runs.' },
  { id: 'mbappe', name: 'Kylian Mbappé', team: 'France', position: 'FW', apps: 2, achievements: 'World Cup Winner, Golden Boot', desc: 'Scored a hat-trick in the 2022 Final and exploded onto the scene as a teenager in 2018.' },
  { id: 'muller-t', name: 'Thomas Müller', team: 'Germany', position: 'FW/AM', apps: 4, achievements: 'World Cup Winner, Golden Boot', desc: 'The ultimate space-investigator, consistently delivering goals and assists in World Cup play.' },
  { id: 'neur', name: 'Manuel Neuer', team: 'Germany', position: 'GK', apps: 4, achievements: 'World Cup Winner, Golden Glove', desc: 'Revolutionized the sweeper-keeper role during Germany\'s dominant 2014 campaign.' },
  { id: 'kahn', name: 'Oliver Kahn', team: 'Germany', position: 'GK', apps: 4, achievements: 'Golden Ball, Golden Glove', desc: 'The only goalkeeper to ever win the Golden Ball, single-handedly carrying Germany to the 2002 Final.' },
  { id: 'villa', name: 'David Villa', team: 'Spain', position: 'ST', apps: 3, achievements: 'World Cup Winner, Silver Boot', desc: 'Spain\'s all-time top scorer whose crucial goals carried the team through the 2010 knockout stages.' },
  { id: 'busquets', name: 'Sergio Busquets', team: 'Spain', position: 'DM', apps: 4, achievements: 'World Cup Winner', desc: 'The invisible pivot who provided the essential defensive balance for Spain\'s 2010 triumph.' },
  { id: 'charlton', name: 'Bobby Charlton', team: 'England', position: 'AM', apps: 4, achievements: 'World Cup Winner, Golden Ball', desc: 'The engine and goalscoring threat of England\'s legendary 1966 World Cup-winning side.' },
  { id: 'muller', name: 'Gerd Müller', team: 'Germany', position: 'ST', apps: 2, achievements: 'World Cup Winner, Golden Boot', desc: 'Der Bomber, whose incredible 14 World Cup goals included the winner in the 1974 Final.' },
  { id: 'dimaria', name: 'Ángel Di María', team: 'Argentina', position: 'W', apps: 4, achievements: 'World Cup Winner', desc: 'The ultimate big-game player who scored in the 2022 Final to help secure Argentina\'s third star.' }
];

let playerDetailsCode = "import { PlayerStats } from './player-stats-types';\n\nexport const PLAYER_DETAILS: Record<string, any> = {\n";
let legendsCode = "export const LEGENDS: any[] = [\n";

legends.forEach(l => {
  legendsCode += `  {
    id: "${l.id}",
    name: "${l.name}",
    team: "${l.team}",
    position: "${l.position}",
    appearances: ${l.apps},
    achievements: "${l.achievements}",
    description: "${l.desc}",
    image: null
  },\n`;
  
  playerDetailsCode += `  "${l.id}": {
    id: "${l.id}",
    career: { appearances: ${l.apps} },
    tournaments: [],
    achievements: { otherRecords: [] },
    legacy: { summary: "${l.desc.replace(/"/g, '\\"')}", rememberedFor: "His legendary World Cup performances." }
  },\n`;
});

legendsCode += "];\n";
playerDetailsCode += "};\n";

fs.writeFileSync('scratch/out.js', legendsCode + '\n' + playerDetailsCode);
console.log('Generated boilerplate.');
