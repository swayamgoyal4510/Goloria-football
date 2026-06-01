export type NewsArticle = {
  id: number;
  headline: string;
  source: string;
  time: string;
  image: string;
  content: string;
};

export const NEWS_DATA: NewsArticle[] = [
  {
    id: 1,
    headline: "FIFA confirms 2026 World Cup format",
    source: "FIFA Official",
    time: "2 hours ago",
    image: "/images/historic/wc_2022.jpg",
    content: `FIFA has officially confirmed the tournament format for the highly anticipated 2026 World Cup, marking the most significant expansion in the competition's history. For the first time, 48 teams will participate in the global showpiece, an increase from the 32-team format that has been in place since 1998.

The expanded tournament will feature 12 groups of four teams each. The top two teams from each group, along with the eight best third-placed teams, will advance to a newly introduced Round of 32. This format guarantees that every participating nation will play a minimum of three matches, preserving the dramatic group-stage finales fans have come to love.

Consequently, the tournament will encompass a staggering 104 matches, significantly expanding the footprint of the event across North America. The competition will span 39 days, culminating in the final on July 19, 2026. 

FIFA officials emphasized that this format prioritizes sporting integrity and player welfare while giving more nations the dream of competing on the world's biggest stage. The expanded knockout phase is expected to produce unprecedented drama as teams navigate an extra hurdle to reach the ultimate prize.`,
  },
  {
    id: 2,
    headline: "World Cup 2030 host updates",
    source: "Sky Sports",
    time: "5 hours ago",
    image: "/images/historic/wc_2010.jpg",
    content: `In an unprecedented move celebrating the centenary of the tournament, the 2030 FIFA World Cup will be hosted across three continents. Morocco, Portugal, and Spain have been confirmed as the primary co-hosts, marking the first time the tournament will be held across North Africa and the Iberian Peninsula.

However, to honor the 100-year anniversary of the inaugural World Cup held in 1930, three South American nations—Uruguay, Argentina, and Paraguay—will each host an opening match. Uruguay's Estadio Centenario in Montevideo, the site of the very first final, is slated to host the ceremonial opening ceremony and match.

Following these initial celebratory matches in South America, the tournament will cross the Atlantic, with the remaining matches played entirely in Morocco, Portugal, and Spain. This ambitious logistical undertaking requires all six host nations to qualify automatically.

Organizers have promised a seamless travel and cultural experience, highlighting the historic ties between the host nations. The 2030 tournament aims to be a global festival, blending the passion of South American football heritage with cutting-edge European and African infrastructure.`,
  },
  {
    id: 3,
    headline: "Greatest World Cup finals revisited",
    source: "ESPN",
    time: "1 day ago",
    image: "/images/historic/wc_2006.jpg",
    content: `The FIFA World Cup final is the pinnacle of the sport, often producing moments that etch themselves into the annals of history. Looking back, a few finals stand out for their sheer drama, tactical brilliance, and unforgettable narratives.

The 2022 final between Argentina and France in Qatar is widely regarded as the greatest ever. Lionel Messi's ultimate triumph, Kylian Mbappé's astonishing hat-trick, and a dramatic penalty shootout culminated in an emotionally exhausting and breathtaking 3-3 draw before Argentina claimed the trophy.

Before Qatar, the 1970 final in Mexico City set the gold standard. Pelé's iconic header and Carlos Alberto's sweeping team goal capped off a 4-1 Brazilian masterclass against Italy, showcasing arguably the most complete team performance in football history.

Other honorable mentions include the 1954 "Miracle of Bern," where West Germany overturned a 2-0 deficit against a heavily favored Hungarian side, and the tense 2006 encounter between Italy and France, forever remembered for Zinedine Zidane's infamous headbutt. These matches define the magic and unpredictability of the World Cup.`,
  },
  {
    id: 4,
    headline: "Top World Cup goals of all time",
    source: "BBC Sport",
    time: "2 days ago",
    image: "/images/historic/wc_1998.jpg",
    content: `Every four years, the World Cup provides a stage for footballing genius, resulting in some of the most spectacular goals ever witnessed. From individual brilliance to thunderous volleys, these moments remain timeless.

Diego Maradona's 'Goal of the Century' against England in 1986 remains the undisputed crown jewel. Picking up the ball inside his own half, the Argentine maestro slalomed past five English players before slotting it home, a sequence of pure magic just minutes after his controversial 'Hand of God' goal.

Dennis Bergkamp's last-minute winner for the Netherlands against Argentina in 1998 is another masterpiece of technique. A breathtaking long pass from Frank de Boer was expertly controlled by Bergkamp with one touch, beating the defender with a second, and finishing with a flawless outside-of-the-boot strike.

More recently, Benjamin Pavard's slice-volley against Argentina in 2018 and Richarlison's acrobatic scissor kick against Serbia in 2022 proved that the modern era continues to produce jaw-dropping strikes. These goals transcend the matches they were scored in, becoming eternal symbols of the beautiful game.`,
  },
  {
    id: 5,
    headline: "Stadiums of the 2026 World Cup",
    source: "The Athletic",
    time: "3 days ago",
    image: "/images/historic/wc_2002.jpg",
    content: `The 2026 World Cup is set to be a monumental logistical feat, utilizing 16 stadiums spread across the United States, Canada, and Mexico. This North American collaboration boasts some of the most technologically advanced and massive sporting venues on the planet.

In the United States, iconic stadiums such as the MetLife Stadium in New Jersey—slated to host the final—and the state-of-the-art SoFi Stadium in Los Angeles highlight the impressive roster. Dallas' AT&T Stadium is expected to draw record crowds, potentially seating over 100,000 fans for its key knockout fixtures.

Mexico brings historic prestige to the lineup with the legendary Estadio Azteca in Mexico City. The Azteca will become the first stadium in history to host matches in three separate World Cups, having previously held the finals in 1970 and 1986. Guadalajara and Monterrey will also serve as vital host cities.

Canada's contributions include the BMO Field in Toronto, which will undergo significant expansion, and the BC Place in Vancouver. The diverse array of venues across three vast nations will provide unique atmospheres, from open-air NFL behemoths to intimate, historic soccer cathedrals, promising a deeply varied fan experience.`,
  }
];
