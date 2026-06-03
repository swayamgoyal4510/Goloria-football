export interface TournamentStat {
  year: number;
  stageReached?: string;
  matches?: number;
  goals?: number;
  assists?: number;
  cleanSheets?: number;
  awards?: string[];
}

export interface PlayerStats {
  id: string;
  career: {
    appearances?: number;
    matchesPlayed?: number;
    goals?: number;
    assists?: number;
    cleanSheets?: number;
    minutesPlayed?: number;
  };
  tournaments: TournamentStat[];
  achievements: {
    titles?: number;
    goldenBalls?: number;
    goldenBoots?: number;
    goldenGloves?: number;
    youngPlayer?: number;
    otherRecords?: string[];
  };
  legacy: {
    summary: string;
    rememberedFor: string;
  };
}

export const PLAYER_DETAILS: Record<string, PlayerStats> = {
  "pele": {
    id: "pele",
    career: { appearances: 4, matchesPlayed: 14, goals: 12 },
    tournaments: [
      { year: 1958, stageReached: "Winner", matches: 4, goals: 6, awards: ["Best Young Player", "Silver Ball"] },
      { year: 1962, stageReached: "Winner", matches: 2, goals: 1 },
      { year: 1966, stageReached: "Group Stage", matches: 2, goals: 1 },
      { year: 1970, stageReached: "Winner", matches: 6, goals: 4, awards: ["Golden Ball"] }
    ],
    achievements: { titles: 3, goldenBalls: 1, youngPlayer: 1, otherRecords: ["Youngest scorer in a World Cup Final (17y 249d)", "Most World Cup titles won by a player (3)"] },
    legacy: { summary: "Pelé is universally acclaimed as one of the greatest players in the history of the sport.", rememberedFor: "His unparalleled skill, athleticism, and the joy he brought to the game, as well as being the only player to win three World Cups." }
  },
  "maradona": {
    id: "maradona",
    career: { appearances: 4, matchesPlayed: 21, goals: 8, assists: 8 },
    tournaments: [
      { year: 1982, stageReached: "Second Group Stage", matches: 5, goals: 2 },
      { year: 1986, stageReached: "Winner", matches: 7, goals: 5, assists: 5, awards: ["Golden Ball", "Silver Shoe"] },
      { year: 1990, stageReached: "Runner-up", matches: 7, goals: 0, assists: 2, awards: ["Bronze Ball"] },
      { year: 1994, stageReached: "Round of 16", matches: 2, goals: 1 }
    ],
    achievements: { titles: 1, goldenBalls: 1, otherRecords: ["Most fouls suffered in a single World Cup (53 in 1986)"] },
    legacy: { summary: "An icon of Argentine football who achieved legendary status for his transcendent performance in 1986.", rememberedFor: "The 'Goal of the Century' and the 'Hand of God' against England, and his almost single-handed triumph in Mexico." }
  },
  "messi": {
    id: "messi",
    career: { appearances: 5, matchesPlayed: 26, goals: 13, assists: 8, minutesPlayed: 2314 },
    tournaments: [
      { year: 2006, stageReached: "Quarter-finals", matches: 3, goals: 1, assists: 1 },
      { year: 2010, stageReached: "Quarter-finals", matches: 5, goals: 0, assists: 1 },
      { year: 2014, stageReached: "Runner-up", matches: 7, goals: 4, assists: 1, awards: ["Golden Ball"] },
      { year: 2018, stageReached: "Round of 16", matches: 4, goals: 1, assists: 2 },
      { year: 2022, stageReached: "Winner", matches: 7, goals: 7, assists: 3, awards: ["Golden Ball", "Silver Boot"] }
    ],
    achievements: { titles: 1, goldenBalls: 2, otherRecords: ["Most matches played in World Cup history (26)", "Most Man of the Match awards (11)", "Only player to win Golden Ball twice"] },
    legacy: { summary: "Widely regarded as the greatest player of his generation, and possibly of all time.", rememberedFor: "Crowning his spectacular career with a fairytale victory in 2022, carrying the weight of a nation." }
  },
  "ronaldo": {
    id: "ronaldo",
    career: { appearances: 5, matchesPlayed: 22, goals: 8, assists: 2 },
    tournaments: [
      { year: 2006, stageReached: "Fourth Place", matches: 6, goals: 1 },
      { year: 2010, stageReached: "Round of 16", matches: 4, goals: 1, assists: 1 },
      { year: 2014, stageReached: "Group Stage", matches: 3, goals: 1, assists: 1 },
      { year: 2018, stageReached: "Round of 16", matches: 4, goals: 4 },
      { year: 2022, stageReached: "Quarter-finals", matches: 5, goals: 1 }
    ],
    achievements: { otherRecords: ["First male player to score in five different World Cups"] },
    legacy: { summary: "One of the most prolific goalscorers in football history with unmatched longevity.", rememberedFor: "His dramatic hat-trick against Spain in 2018 and relentless dedication to greatness." }
  },
  "ronaldo9": {
    id: "ronaldo9",
    career: { appearances: 4, matchesPlayed: 19, goals: 15, assists: 5 },
    tournaments: [
      { year: 1994, stageReached: "Winner", matches: 0, goals: 0 },
      { year: 1998, stageReached: "Runner-up", matches: 7, goals: 4, assists: 3, awards: ["Golden Ball"] },
      { year: 2002, stageReached: "Winner", matches: 7, goals: 8, assists: 1, awards: ["Golden Boot", "Silver Ball"] },
      { year: 2006, stageReached: "Quarter-finals", matches: 5, goals: 3, assists: 1, awards: ["Bronze Boot"] }
    ],
    achievements: { titles: 2, goldenBalls: 1, goldenBoots: 1, otherRecords: ["Held the all-time scoring record (15) until 2014"] },
    legacy: { summary: "A phenomenon who redefined the striker role with his terrifying blend of speed and skill.", rememberedFor: "Overcoming severe knee injuries to score both goals in the 2002 Final." }
  },
  "zidane": {
    id: "zidane",
    career: { appearances: 3, matchesPlayed: 12, goals: 5, assists: 3 },
    tournaments: [
      { year: 1998, stageReached: "Winner", matches: 5, goals: 2, assists: 1 },
      { year: 2002, stageReached: "Group Stage", matches: 1, goals: 0, assists: 0 },
      { year: 2006, stageReached: "Runner-up", matches: 6, goals: 3, assists: 2, awards: ["Golden Ball"] }
    ],
    achievements: { titles: 1, goldenBalls: 1, otherRecords: ["One of only four players to score in two different World Cup finals"] },
    legacy: { summary: "A generational playmaker known for his elegance, vision, and big-game performances.", rememberedFor: "His two headers in the 1998 Final and his controversial but iconic exit in 2006." }
  },
  "beckenbauer": {
    id: "beckenbauer",
    career: { appearances: 3, matchesPlayed: 18, goals: 5 },
    tournaments: [
      { year: 1966, stageReached: "Runner-up", matches: 6, goals: 4, awards: ["Best Young Player"] },
      { year: 1970, stageReached: "Third Place", matches: 5, goals: 1 },
      { year: 1974, stageReached: "Winner", matches: 7, goals: 0, awards: ["Silver Ball"] }
    ],
    achievements: { titles: 1, youngPlayer: 1, otherRecords: ["Only one of three people to win the World Cup as both a player and a manager"] },
    legacy: { summary: "Der Kaiser defined the modern sweeper role and became synonymous with German dominance.", rememberedFor: "Playing the 1970 semi-final with a dislocated shoulder in a sling, and captaining West Germany to glory on home soil in 1974." }
  },
  "cruyff": {
    id: "cruyff",
    career: { appearances: 1, matchesPlayed: 7, goals: 3 },
    tournaments: [
      { year: 1974, stageReached: "Runner-up", matches: 7, goals: 3, awards: ["Golden Ball"] }
    ],
    achievements: { goldenBalls: 1 },
    legacy: { summary: "The brilliant conductor of the legendary Dutch 'Total Football' side.", rememberedFor: "The 'Cruyff Turn' and revolutionizing football philosophy, despite never winning the World Cup." }
  },
  "klose": {
    id: "klose",
    career: { appearances: 4, matchesPlayed: 24, goals: 16, assists: 1 },
    tournaments: [
      { year: 2002, stageReached: "Runner-up", matches: 7, goals: 5, awards: ["Silver Boot"] },
      { year: 2006, stageReached: "Third Place", matches: 7, goals: 5, assists: 1, awards: ["Golden Boot"] },
      { year: 2010, stageReached: "Third Place", matches: 5, goals: 4 },
      { year: 2014, stageReached: "Winner", matches: 5, goals: 2 }
    ],
    achievements: { titles: 1, goldenBoots: 1, otherRecords: ["All-time leading goalscorer in World Cup history (16 goals)", "Most medals won (1 gold, 1 silver, 2 bronze)"] },
    legacy: { summary: "A supreme poacher and aerial threat whose goalscoring consistency was unmatched on the biggest stage.", rememberedFor: "Breaking Ronaldo's scoring record in Brazil during the famous 7-1 semi-final." }
  },
  "maldini": {
    id: "maldini",
    career: { appearances: 4, matchesPlayed: 23, goals: 0, cleanSheets: 10, minutesPlayed: 2216 },
    tournaments: [
      { year: 1990, stageReached: "Third Place", matches: 7, goals: 0, cleanSheets: 5 },
      { year: 1994, stageReached: "Runner-up", matches: 7, goals: 0, cleanSheets: 2 },
      { year: 1998, stageReached: "Quarter-finals", matches: 5, goals: 0, cleanSheets: 2 },
      { year: 2002, stageReached: "Round of 16", matches: 4, goals: 0, cleanSheets: 1 }
    ],
    achievements: { otherRecords: ["Second most minutes played in World Cup history (2,216)"] },
    legacy: { summary: "One of the greatest defenders of all time, representing Italian defensive perfection.", rememberedFor: "His flawless positioning, immense leadership, and setting the benchmark for modern defending across four tournaments." }
  },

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
  },
  "fontaine": {
    id: "fontaine",
    career: { appearances: 1, matchesPlayed: 6, goals: 13 },
    tournaments: [
      { year: 1958, stageReached: "Third Place", matches: 6, goals: 13, awards: ["Golden Boot"] }
    ],
    achievements: { goldenBoots: 1, otherRecords: ["Most goals scored in a single World Cup tournament (13)"] },
    legacy: { summary: "Holds the unbreakable record of 13 goals in a single tournament.", rememberedFor: "His incredible efficiency in front of goal during the 1958 World Cup in Sweden." }
  },
  "kocsis": {
    id: "kocsis",
    career: { appearances: 1, matchesPlayed: 5, goals: 11 },
    tournaments: [
      { year: 1954, stageReached: "Runner-up", matches: 5, goals: 11, awards: ["Golden Boot"] }
    ],
    achievements: { goldenBoots: 1, otherRecords: ["First player to score two hat-tricks in a single World Cup"] },
    legacy: { summary: "The legendary marksman of Hungary's Mighty Magyars who scored 11 goals in 1954.", rememberedFor: "His exceptional heading ability, earning him the nickname 'Golden Head'." }
  },
  "klinsmann": {
    id: "klinsmann",
    career: { appearances: 3, matchesPlayed: 17, goals: 11, assists: 3 },
    tournaments: [
      { year: 1990, stageReached: "Winner", matches: 7, goals: 3, assists: 1 },
      { year: 1994, stageReached: "Quarter-finals", matches: 5, goals: 5, assists: 1 },
      { year: 1998, stageReached: "Quarter-finals", matches: 5, goals: 3, assists: 1 }
    ],
    achievements: { titles: 1, otherRecords: ["First player to score at least 3 goals in three consecutive World Cups"] },
    legacy: { summary: "A dynamic and acrobatic striker who spearheaded the German attack for a decade.", rememberedFor: "His iconic diving celebrations and crucial goals in the 1990 tournament." }
  },
  "rahn": {
    id: "rahn",
    career: { appearances: 2, matchesPlayed: 10, goals: 10 },
    tournaments: [
      { year: 1954, stageReached: "Winner", matches: 4, goals: 4 },
      { year: 1958, stageReached: "Fourth Place", matches: 6, goals: 6 }
    ],
    achievements: { titles: 1, otherRecords: ["Scored the winning goal in the 'Miracle of Bern'"] },
    legacy: { summary: "The hero of West Germany's 1954 triumph, providing one of the most famous goals in football history.", rememberedFor: "His late equalizer and winning goal against the heavy favorites Hungary in the 1954 Final." }
  },
  "lineker": {
    id: "lineker",
    career: { appearances: 2, matchesPlayed: 12, goals: 10 },
    tournaments: [
      { year: 1986, stageReached: "Quarter-finals", matches: 5, goals: 6, awards: ["Golden Boot"] },
      { year: 1990, stageReached: "Fourth Place", matches: 7, goals: 4 }
    ],
    achievements: { goldenBoots: 1, otherRecords: ["England's all-time top scorer in World Cups (10) until passed by Kane"] },
    legacy: { summary: "The ultimate penalty-box predator who won the Golden Boot in 1986.", rememberedFor: "His supreme finishing and never receiving a yellow or red card in his entire career." }
  },
  "batistuta": {
    id: "batistuta",
    career: { appearances: 3, matchesPlayed: 12, goals: 10, assists: 1 },
    tournaments: [
      { year: 1994, stageReached: "Round of 16", matches: 4, goals: 4 },
      { year: 1998, stageReached: "Quarter-finals", matches: 5, goals: 5, awards: ["Silver Boot"] },
      { year: 2002, stageReached: "Group Stage", matches: 3, goals: 1 }
    ],
    achievements: { otherRecords: ["Only player to score a hat-trick in two different World Cups (1994, 1998)"] },
    legacy: { summary: "Batigol was a fearsome striker whose power and precision made him Argentina's top scorer for years.", rememberedFor: "His devastating strikes and iconic machine-gun celebration." }
  },
  "cubillas": {
    id: "cubillas",
    career: { appearances: 3, matchesPlayed: 13, goals: 10, assists: 2 },
    tournaments: [
      { year: 1970, stageReached: "Quarter-finals", matches: 4, goals: 5, awards: ["Best Young Player", "Bronze Boot"] },
      { year: 1978, stageReached: "Second Group Stage", matches: 6, goals: 5, awards: ["Silver Boot"] },
      { year: 1982, stageReached: "Group Stage", matches: 3, goals: 0 }
    ],
    achievements: { youngPlayer: 1, otherRecords: ["Highest scoring midfielder in World Cup history"] },
    legacy: { summary: "Peru's greatest ever player, lighting up the 1970 and 1978 tournaments with his free kicks and dribbling.", rememberedFor: "His spectacular outside-of-the-boot free kick against Scotland in 1978." }
  },
  "lato": {
    id: "lato",
    career: { appearances: 3, matchesPlayed: 20, goals: 10, assists: 7 },
    tournaments: [
      { year: 1974, stageReached: "Third Place", matches: 7, goals: 7, awards: ["Golden Boot"] },
      { year: 1978, stageReached: "Second Group Stage", matches: 6, goals: 2 },
      { year: 1982, stageReached: "Third Place", matches: 7, goals: 1 }
    ],
    achievements: { goldenBoots: 1, otherRecords: ["Led Poland to two third-place finishes in the World Cup"] },
    legacy: { summary: "The rapid winger who stunned the world by winning the Golden Boot in 1974.", rememberedFor: "His blistering pace and scoring the winning goal against Brazil in the 1974 third-place playoff." }
  },
  "littbarski": {
    id: "littbarski",
    career: { appearances: 3, matchesPlayed: 18, goals: 3, assists: 7 },
    tournaments: [
      { year: 1982, stageReached: "Runner-up", matches: 7, goals: 2, assists: 4 },
      { year: 1986, stageReached: "Runner-up", matches: 5, goals: 0, assists: 2 },
      { year: 1990, stageReached: "Winner", matches: 6, goals: 1, assists: 1 }
    ],
    achievements: { titles: 1, otherRecords: ["One of the highest assist providers in World Cup history (7)"] },
    legacy: { summary: "A brilliant dribbler who played in three consecutive World Cup finals for West Germany.", rememberedFor: "His incredible creative vision and finally winning the trophy in 1990." }
  },
  "shilton": {
    id: "shilton",
    career: { appearances: 3, matchesPlayed: 17, cleanSheets: 10 },
    tournaments: [
      { year: 1982, stageReached: "Second Group Stage", matches: 5, cleanSheets: 4 },
      { year: 1986, stageReached: "Quarter-finals", matches: 5, cleanSheets: 3 },
      { year: 1990, stageReached: "Fourth Place", matches: 7, cleanSheets: 3 }
    ],
    achievements: { otherRecords: ["Joint-record holder for most clean sheets in World Cup history (10)"] },
    legacy: { summary: "England's most capped player, maintaining a remarkable clean sheet record across three World Cups.", rememberedFor: "His incredible longevity and conceding the famous 'Hand of God' goal." }
  },
  "barthez": {
    id: "barthez",
    career: { appearances: 3, matchesPlayed: 17, cleanSheets: 10 },
    tournaments: [
      { year: 1998, stageReached: "Winner", matches: 7, cleanSheets: 5, awards: ["Yashin Award"] },
      { year: 2002, stageReached: "Group Stage", matches: 3, cleanSheets: 1 },
      { year: 2006, stageReached: "Runner-up", matches: 7, cleanSheets: 4 }
    ],
    achievements: { titles: 1, otherRecords: ["Joint-record holder for most clean sheets in World Cup history (10)"] },
    legacy: { summary: "France's eccentric but brilliant goalkeeper who was instrumental in their 1998 triumph.", rememberedFor: "Blanc kissing his bald head for luck before every match in 1998." }
  },
  "maier": {
    id: "maier",
    career: { appearances: 4, matchesPlayed: 18, cleanSheets: 8 },
    tournaments: [
      { year: 1970, stageReached: "Third Place", matches: 5, cleanSheets: 1 },
      { year: 1974, stageReached: "Winner", matches: 7, cleanSheets: 4 },
      { year: 1978, stageReached: "Second Group Stage", matches: 6, cleanSheets: 3 }
    ],
    achievements: { titles: 1, otherRecords: ["First goalkeeper to achieve 4 clean sheets in a single tournament"] },
    legacy: { summary: "The 'Cat from Anzing' was one of the greatest goalkeepers of his generation.", rememberedFor: "His phenomenal agility and forming the backbone of the 1974 winning team." }
  },
  "taffarel": {
    id: "taffarel",
    career: { appearances: 3, matchesPlayed: 18, cleanSheets: 8 },
    tournaments: [
      { year: 1990, stageReached: "Round of 16", matches: 4, cleanSheets: 2 },
      { year: 1994, stageReached: "Winner", matches: 7, cleanSheets: 5 },
      { year: 1998, stageReached: "Runner-up", matches: 7, cleanSheets: 1 }
    ],
    achievements: { titles: 1, otherRecords: ["Kept 5 clean sheets during Brazil's 1994 title run"] },
    legacy: { summary: "Brazil's trusted penalty-saver who brought stability to their defense.", rememberedFor: "His heroics in the 1994 World Cup Final penalty shootout." }
  }
};
