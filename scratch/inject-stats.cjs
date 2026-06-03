const fs = require('fs');

const data = `
  "muller-t": {
    id: "muller-t",
    career: { appearances: 4, matchesPlayed: 19, goals: 10, assists: 6 },
    tournaments: [
      { year: 2010, stageReached: "Third Place", matches: 6, goals: 5, assists: 3, awards: ["Golden Boot", "Best Young Player"] },
      { year: 2014, stageReached: "Winner", matches: 7, goals: 5, assists: 3, awards: ["Silver Boot", "Silver Ball"] },
      { year: 2018, stageReached: "Group Stage", matches: 3, goals: 0, assists: 0 },
      { year: 2022, stageReached: "Group Stage", matches: 3, goals: 0, assists: 0 }
    ],
    achievements: { titles: 1, goldenBoots: 1, youngPlayer: 1, otherRecords: ["Third all-time World Cup assist provider (6)"] },
    legacy: { summary: "The ultimate space-investigator, consistently delivering goals and assists in World Cup play.", rememberedFor: "His devastating intelligence and relentless work rate that spearheaded Germany's 2014 triumph." }
  },
  "mbappe": {
    id: "mbappe",
    career: { appearances: 2, matchesPlayed: 14, goals: 12, assists: 3 },
    tournaments: [
      { year: 2018, stageReached: "Winner", matches: 7, goals: 4, assists: 1, awards: ["Best Young Player"] },
      { year: 2022, stageReached: "Runner-up", matches: 7, goals: 8, assists: 2, awards: ["Golden Boot", "Silver Ball"] }
    ],
    achievements: { titles: 1, goldenBoots: 1, youngPlayer: 1, otherRecords: ["Most goals in World Cup Finals (4)", "Second teenager to score in a Final after Pelé"] },
    legacy: { summary: "Scored a hat-trick in the 2022 Final and exploded onto the scene as a teenager in 2018.", rememberedFor: "His frightening pace and becoming only the second player in history to score a hat-trick in a World Cup Final." }
  },
  "dunga": {
    id: "dunga",
    career: { appearances: 3, matchesPlayed: 18, goals: 1 },
    tournaments: [
      { year: 1990, stageReached: "Round of 16", matches: 4, goals: 0 },
      { year: 1994, stageReached: "Winner", matches: 7, goals: 0 },
      { year: 1998, stageReached: "Runner-up", matches: 7, goals: 1 }
    ],
    achievements: { titles: 1, otherRecords: ["Captained Brazil in two consecutive World Cup finals (1994, 1998)"] },
    legacy: { summary: "The fierce, pragmatic captain who lifted the 1994 trophy, redefining Brazilian midfield grit.", rememberedFor: "Burying the crucial fourth penalty in the 1994 shootout and establishing the 'Era Dunga' of tough, uncompromising football." }
  },
  "cafu": {
    id: "cafu",
    career: { appearances: 4, matchesPlayed: 20, goals: 0, assists: 2 },
    tournaments: [
      { year: 1994, stageReached: "Winner", matches: 3, goals: 0 },
      { year: 1998, stageReached: "Runner-up", matches: 6, goals: 0 },
      { year: 2002, stageReached: "Winner", matches: 7, goals: 0 },
      { year: 2006, stageReached: "Quarter-finals", matches: 4, goals: 0 }
    ],
    achievements: { titles: 2, otherRecords: ["Most matches won by a player in World Cup history (16)"] },
    legacy: { summary: "The only male player in history to appear in three consecutive World Cup Finals.", rememberedFor: "His inexhaustible running down the right flank and famously holding the trophy aloft as captain in 2002." }
  },
  "xavi": {
    id: "xavi",
    career: { appearances: 4, matchesPlayed: 15, goals: 0, assists: 3 },
    tournaments: [
      { year: 2002, stageReached: "Quarter-finals", matches: 3, goals: 0 },
      { year: 2006, stageReached: "Round of 16", matches: 4, goals: 0, assists: 1 },
      { year: 2010, stageReached: "Winner", matches: 7, goals: 0, assists: 2 },
      { year: 2014, stageReached: "Group Stage", matches: 1, goals: 0 }
    ],
    achievements: { titles: 1, otherRecords: ["Completed 599 passes in the 2010 World Cup, more than any other player"] },
    legacy: { summary: "The metronomic pass-master who orchestrated Spain's tiki-taka dominance.", rememberedFor: "Being the architectural brain behind Spain's 2010 triumph, dictating the tempo of every single match." }
  },
  "iniesta": {
    id: "iniesta",
    career: { appearances: 4, matchesPlayed: 14, goals: 2, assists: 1 },
    tournaments: [
      { year: 2006, stageReached: "Round of 16", matches: 1, goals: 0 },
      { year: 2010, stageReached: "Winner", matches: 6, goals: 2 },
      { year: 2014, stageReached: "Group Stage", matches: 3, goals: 0, assists: 1 },
      { year: 2018, stageReached: "Round of 16", matches: 4, goals: 0 }
    ],
    achievements: { titles: 1, otherRecords: ["Man of the Match in the 2010 World Cup Final"] },
    legacy: { summary: "Scored the dramatic extra-time winner in 2010 to give Spain its first-ever World Cup.", rememberedFor: "The most important goal in Spanish football history against the Netherlands in Soccer City, Johannesburg." }
  },
  "romario": {
    id: "romario",
    career: { appearances: 2, matchesPlayed: 8, goals: 5, assists: 2 },
    tournaments: [
      { year: 1990, stageReached: "Round of 16", matches: 1, goals: 0 },
      { year: 1994, stageReached: "Winner", matches: 7, goals: 5, assists: 2, awards: ["Golden Ball", "Bronze Boot"] }
    ],
    achievements: { titles: 1, goldenBalls: 1, otherRecords: ["Scored five goals in seven games en route to the 1994 title"] },
    legacy: { summary: "The penalty-box genius who powered Brazil to the 1994 title with his clinical finishing.", rememberedFor: "His devastating partnership with Bebeto and carrying a pragmatic Brazil side to World Cup glory in the USA." }
  },
  "rivaldo": {
    id: "rivaldo",
    career: { appearances: 2, matchesPlayed: 14, goals: 8, assists: 3 },
    tournaments: [
      { year: 1998, stageReached: "Runner-up", matches: 7, goals: 3, assists: 2 },
      { year: 2002, stageReached: "Winner", matches: 7, goals: 5, assists: 1, awards: ["Silver Boot"] }
    ],
    achievements: { titles: 1, otherRecords: ["Scored in the first five matches of the 2002 World Cup"] },
    legacy: { summary: "The creative heartbeat of the 2002 champions, combining spectacular skill with crucial goals.", rememberedFor: "His brilliant, deceptive dummy that set up Ronaldo's opening goal in the 2002 Final." }
  },
  "modric": {
    id: "modric",
    career: { appearances: 4, matchesPlayed: 19, goals: 2, assists: 1 },
    tournaments: [
      { year: 2006, stageReached: "Group Stage", matches: 2, goals: 0 },
      { year: 2014, stageReached: "Group Stage", matches: 3, goals: 0 },
      { year: 2018, stageReached: "Runner-up", matches: 7, goals: 2, assists: 1, awards: ["Golden Ball"] },
      { year: 2022, stageReached: "Third Place", matches: 7, goals: 0, awards: ["Bronze Ball"] }
    ],
    achievements: { goldenBalls: 1, otherRecords: ["Captained Croatia to their first-ever World Cup Final (2018)"] },
    legacy: { summary: "The relentless maestro who inspired a nation of four million to back-to-back deep tournament runs.", rememberedFor: "Covering more ground than any other player in 2018 and winning the Golden Ball despite losing the final." }
  },
  "dimaria": {
    id: "dimaria",
    career: { appearances: 4, matchesPlayed: 18, goals: 3, assists: 2 },
    tournaments: [
      { year: 2010, stageReached: "Quarter-finals", matches: 5, goals: 0 },
      { year: 2014, stageReached: "Runner-up", matches: 5, goals: 1 },
      { year: 2018, stageReached: "Round of 16", matches: 3, goals: 1 },
      { year: 2022, stageReached: "Winner", matches: 5, goals: 1, assists: 2 }
    ],
    achievements: { titles: 1, otherRecords: ["Scored the second goal in the 2022 World Cup Final"] },
    legacy: { summary: "The ultimate big-game player who scored in the 2022 Final to help secure Argentina's third star.", rememberedFor: "His electrifying performance in the first half of the 2022 Final against France." }
  },
  "neur": {
    id: "neur",
    career: { appearances: 4, matchesPlayed: 19, cleanSheets: 7 },
    tournaments: [
      { year: 2010, stageReached: "Third Place", matches: 6, cleanSheets: 3 },
      { year: 2014, stageReached: "Winner", matches: 7, cleanSheets: 4, awards: ["Golden Glove"] },
      { year: 2018, stageReached: "Group Stage", matches: 3, cleanSheets: 0 },
      { year: 2022, stageReached: "Group Stage", matches: 3, cleanSheets: 0 }
    ],
    achievements: { titles: 1, otherRecords: ["Most appearances by a goalkeeper in World Cup history (19)"] },
    legacy: { summary: "Revolutionized the sweeper-keeper role during Germany's dominant 2014 campaign.", rememberedFor: "Acting as an extra defender against Algeria in 2014 and winning the Golden Glove." }
  },
  "kahn": {
    id: "kahn",
    career: { appearances: 4, matchesPlayed: 8, cleanSheets: 5 },
    tournaments: [
      { year: 1994, stageReached: "Quarter-finals", matches: 0 },
      { year: 1998, stageReached: "Quarter-finals", matches: 0 },
      { year: 2002, stageReached: "Runner-up", matches: 7, cleanSheets: 5, awards: ["Golden Ball", "Golden Glove"] },
      { year: 2006, stageReached: "Third Place", matches: 1, cleanSheets: 0 }
    ],
    achievements: { goldenBalls: 1, otherRecords: ["Only goalkeeper in history to win the World Cup Golden Ball"] },
    legacy: { summary: "The only goalkeeper to ever win the Golden Ball, single-handedly carrying Germany to the 2002 Final.", rememberedFor: "His terrifying presence, unmatched reflexes, and heroics throughout the 2002 tournament." }
  },
  "garrincha": {
    id: "garrincha",
    career: { appearances: 3, matchesPlayed: 12, goals: 5 },
    tournaments: [
      { year: 1958, stageReached: "Winner", matches: 4, goals: 0 },
      { year: 1962, stageReached: "Winner", matches: 6, goals: 4, awards: ["Golden Ball", "Golden Boot"] },
      { year: 1966, stageReached: "Group Stage", matches: 2, goals: 1 }
    ],
    achievements: { titles: 2, goldenBalls: 1, goldenBoots: 1, otherRecords: ["Never lost a match for Brazil when playing alongside Pelé"] },
    legacy: { summary: "The joy of the people, who single-handedly guided Brazil to the 1962 title after Pelé's injury.", rememberedFor: "His mesmerizing dribbling ability and dragging Brazil to back-to-back championships." }
  },
  "jairzinho": {
    id: "jairzinho",
    career: { appearances: 3, matchesPlayed: 16, goals: 9 },
    tournaments: [
      { year: 1966, stageReached: "Group Stage", matches: 3, goals: 0 },
      { year: 1970, stageReached: "Winner", matches: 6, goals: 7, awards: ["Silver Boot"] },
      { year: 1974, stageReached: "Fourth Place", matches: 7, goals: 2 }
    ],
    achievements: { titles: 1, otherRecords: ["One of only two players to score in every match of a World Cup campaign"] },
    legacy: { summary: "The Hurricane, famously scoring in every single match of Brazil's flawless 1970 campaign.", rememberedFor: "His relentless goalscoring throughout 1970, including the decisive strike against England." }
  },
  "rossi": {
    id: "rossi",
    career: { appearances: 3, matchesPlayed: 14, goals: 9 },
    tournaments: [
      { year: 1978, stageReached: "Fourth Place", matches: 7, goals: 3, awards: ["Silver Ball"] },
      { year: 1982, stageReached: "Winner", matches: 7, goals: 6, awards: ["Golden Boot", "Golden Ball"] },
      { year: 1986, stageReached: "Round of 16", matches: 0, goals: 0 }
    ],
    achievements: { titles: 1, goldenBalls: 1, goldenBoots: 1, otherRecords: ["Italy's joint-top scorer in World Cup history (9)"] },
    legacy: { summary: "The hero of Spain '82, whose goals against Brazil, Poland, and West Germany secured Italy's third star.", rememberedFor: "His legendary hat-trick against arguably the greatest Brazil team never to win a World Cup." }
  },
  "matthaus": {
    id: "matthaus",
    career: { appearances: 5, matchesPlayed: 25, goals: 6 },
    tournaments: [
      { year: 1982, stageReached: "Runner-up", matches: 2, goals: 0 },
      { year: 1986, stageReached: "Runner-up", matches: 7, goals: 1 },
      { year: 1990, stageReached: "Winner", matches: 7, goals: 4, awards: ["Silver Ball"] },
      { year: 1994, stageReached: "Quarter-finals", matches: 5, goals: 1 },
      { year: 1998, stageReached: "Quarter-finals", matches: 4, goals: 0 }
    ],
    achievements: { titles: 1, otherRecords: ["Second most matches played in World Cup history (25)", "First outfield player to appear in five World Cups"] },
    legacy: { summary: "A midfield dynamo whose longevity and leadership culminated in captaining the 1990 champions.", rememberedFor: "Marking Maradona out of the 1986 Final, before evolving to dominate the 1990 tournament." }
  },
  "cannavaro": {
    id: "cannavaro",
    career: { appearances: 4, matchesPlayed: 18, goals: 0, cleanSheets: 8 },
    tournaments: [
      { year: 1998, stageReached: "Quarter-finals", matches: 5, cleanSheets: 2 },
      { year: 2002, stageReached: "Round of 16", matches: 3, cleanSheets: 1 },
      { year: 2006, stageReached: "Winner", matches: 7, cleanSheets: 5, awards: ["Silver Ball"] },
      { year: 2010, stageReached: "Group Stage", matches: 3, cleanSheets: 0 }
    ],
    achievements: { titles: 1, otherRecords: ["Won the Ballon d'Or immediately following his 2006 World Cup triumph"] },
    legacy: { summary: "Captained Italy to 2006 glory with arguably the greatest defensive tournament performance in history.", rememberedFor: "His flawless aerial dominance and crucial interventions against Germany in the 2006 semi-final." }
  },
  "baggio": {
    id: "baggio",
    career: { appearances: 3, matchesPlayed: 16, goals: 9, assists: 3 },
    tournaments: [
      { year: 1990, stageReached: "Third Place", matches: 5, goals: 2 },
      { year: 1994, stageReached: "Runner-up", matches: 7, goals: 5, awards: ["Silver Ball", "Silver Boot"] },
      { year: 1998, stageReached: "Quarter-finals", matches: 4, goals: 2, assists: 3 }
    ],
    achievements: { otherRecords: ["Italy's joint-top scorer in World Cup history (9)", "Only Italian to score in three different World Cups"] },
    legacy: { summary: "The Divine Ponytail, whose brilliance dragged Italy to the 1994 Final before a heartbreaking penalty miss.", rememberedFor: "His magical solo goal against Czechoslovakia in 1990 and his heroics throughout the 1994 knockout stage." }
  },
  "villa": {
    id: "villa",
    career: { appearances: 3, matchesPlayed: 12, goals: 9, assists: 1 },
    tournaments: [
      { year: 2006, stageReached: "Round of 16", matches: 4, goals: 3 },
      { year: 2010, stageReached: "Winner", matches: 7, goals: 5, assists: 1, awards: ["Silver Boot", "Bronze Ball"] },
      { year: 2014, stageReached: "Group Stage", matches: 1, goals: 1 }
    ],
    achievements: { titles: 1, otherRecords: ["Spain's all-time top scorer in World Cups (9)"] },
    legacy: { summary: "Spain's all-time top scorer whose crucial goals carried the team through the 2010 knockout stages.", rememberedFor: "Scoring the winning goals in the Round of 16 and Quarter-finals en route to Spain's 2010 triumph." }
  },
  "busquets": {
    id: "busquets",
    career: { appearances: 4, matchesPlayed: 17, goals: 0, assists: 1 },
    tournaments: [
      { year: 2010, stageReached: "Winner", matches: 7, goals: 0 },
      { year: 2014, stageReached: "Group Stage", matches: 2, goals: 0 },
      { year: 2018, stageReached: "Round of 16", matches: 4, goals: 0 },
      { year: 2022, stageReached: "Round of 16", matches: 4, goals: 0 }
    ],
    achievements: { titles: 1, otherRecords: ["Highest pass completion rate of the 2010 World Cup"] },
    legacy: { summary: "The invisible pivot who provided the essential defensive balance for Spain's 2010 triumph.", rememberedFor: "Allowing Xavi and Iniesta to flourish by perfectly shielding the defense across four tournaments." }
  },
  "charlton": {
    id: "charlton",
    career: { appearances: 4, matchesPlayed: 14, goals: 4 },
    tournaments: [
      { year: 1958, stageReached: "Group Stage", matches: 0, goals: 0 },
      { year: 1962, stageReached: "Quarter-finals", matches: 4, goals: 1 },
      { year: 1966, stageReached: "Winner", matches: 6, goals: 3, awards: ["Golden Ball"] },
      { year: 1970, stageReached: "Quarter-finals", matches: 4, goals: 0 }
    ],
    achievements: { titles: 1, goldenBalls: 1, otherRecords: ["Scored twice in the 1966 semi-final against Portugal"] },
    legacy: { summary: "The engine and goalscoring threat of England's legendary 1966 World Cup-winning side.", rememberedFor: "His spectacular long-range strikes and driving runs that propelled England to their only World Cup victory." }
  },
  "muller": {
    id: "muller",
    career: { appearances: 2, matchesPlayed: 13, goals: 14 },
    tournaments: [
      { year: 1970, stageReached: "Third Place", matches: 6, goals: 10, awards: ["Golden Boot"] },
      { year: 1974, stageReached: "Winner", matches: 7, goals: 4 }
    ],
    achievements: { titles: 1, goldenBoots: 1, otherRecords: ["Held the all-time World Cup goalscoring record (14) for 32 years"] },
    legacy: { summary: "Der Bomber, whose incredible 14 World Cup goals included the winner in the 1974 Final.", rememberedFor: "His unparalleled penalty-box instincts and turning neatly to score the decisive goal against the Netherlands in 1974." }
  }
`;

const file = fs.readFileSync('src/lib/player-stats.ts', 'utf8');
const replacement = file.replace(/  "garrincha": \{[\s\S]*\}\s*};\s*$/, data + '\n};\n');
fs.writeFileSync('src/lib/player-stats.ts', replacement);
console.log('Replaced end of player-stats.ts with rich data.');
