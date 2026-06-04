import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ChevronRight } from "lucide-react";

export const Route = createFileRoute("/journey/")({
  component: JourneyHub,
});

const JOURNEYS = [
  { id: "2022", year: "2022", champion: "Argentina", host: "Qatar", runnerUp: "France", title: "Messi's Crowning Glory", description: "Argentina wins a thrilling final on penalties.", story: "Lionel Messi finally lifts the World Cup in his fifth attempt.", impact: "Cemented Messi's legacy and marked the first winter World Cup.", image: "/images/historic/wc_2022.jpg" },
  { id: "2018", year: "2018", champion: "France", host: "Russia", runnerUp: "Croatia", title: "Les Bleus Triumph", description: "A young French squad dominates the tournament.", story: "Kylian Mbappé becomes the first teenager since Pelé to score in a final.", impact: "France wins their second star twenty years after their first.", image: "/images/historic/wc_2018.jpg" },
  { id: "2014", year: "2014", champion: "Germany", host: "Brazil", runnerUp: "Argentina", title: "German Efficiency", description: "Germany becomes the first European team to win in the Americas.", story: "Mario Götze scores a stunning extra-time winner.", impact: "Included the historic 7-1 semi-final humiliation of hosts Brazil.", image: "/images/historic/wc_2014.jpg" },
  { id: "2010", year: "2010", champion: "Spain", host: "South Africa", runnerUp: "Netherlands", title: "Tiki-Taka Reigns", description: "Spain's golden generation claims their first world title.", story: "Andrés Iniesta's late extra-time goal wins the final.", impact: "The first World Cup held on African soil.", image: "/images/historic/wc_2010.jpg" },
  { id: "2006", year: "2006", champion: "Italy", host: "Germany", runnerUp: "France", title: "Azzurri Resilience", description: "Italy wins a dramatic penalty shootout in Berlin.", story: "Zidane's shocking headbutt in his final professional match.", impact: "Italy overcomes a domestic scandal to win their fourth World Cup.", image: "/images/historic/wc_2006.jpg" },
  { id: "2002", year: "2002", champion: "Brazil", host: "South Korea & Japan", runnerUp: "Germany", title: "Penta Campeão", description: "Brazil secures an unprecedented fifth World Cup.", story: "Ronaldo's incredible redemption, scoring both goals in the final.", impact: "The first World Cup co-hosted by two nations and the first in Asia.", image: "/images/historic/wc_2002.jpg" },
  { id: "1998", year: "1998", champion: "France", host: "France", runnerUp: "Brazil", title: "Glory on Home Soil", description: "France wins their first World Cup in front of their home fans.", story: "Zinedine Zidane scores two headers in the final against Brazil.", impact: "The tournament expanded to 32 teams for the first time.", image: "/images/historic/wc_1998.jpg" },
  { id: "1994", year: "1994", champion: "Brazil", host: "United States", runnerUp: "Italy", title: "Baggio's Heartbreak", description: "Brazil secures a historic fourth star in a tournament defined by record crowds and a tragic final penalty.", story: "Roberto Baggio skies the decisive penalty over the crossbar in the shootout.", impact: "The first World Cup held in North America broke attendance records that still stand today.", image: "/images/historic/wc_1994.jpg" },
  { id: "1990", year: "1990", champion: "West Germany", host: "Italy", runnerUp: "Argentina", title: "The Magic of Italia '90", description: "West Germany gains revenge over Maradona's Argentina in a tournament that forced the rules of football to change.", story: "Gazza's tears capture the emotion of a nation, while Totò Schillaci unexpectedly emerges from obscurity to win the Golden Boot on home soil.", impact: "A famously defensive and physical tournament with the lowest goals-per-game average, leading directly to the back-pass rule.", image: "/images/historic/wc_1990.jpg" },
  { id: "1986", year: "1986", champion: "Argentina", host: "Mexico", runnerUp: "West Germany", title: "Maradona's Masterpiece", description: "Diego Maradona delivers the ultimate individual performance to single-handedly drag Argentina to glory.", story: "Diego Maradona's infamous 'Hand of God' followed four minutes later by the breathtaking 'Goal of the Century'.", impact: "Perhaps the greatest individual tournament performance in history by a single player, elevating Maradona to the status of a footballing god.", image: "/images/historic/wc_1986.jpg" },
  { id: "1982", year: "1982", champion: "Italy", host: "Spain", runnerUp: "West Germany", title: "Rossi's Redemption", description: "Paolo Rossi shatters Brazilian dreams and leads an unfancied Italy to their third world title.", story: "Paolo Rossi, fresh off a suspension, awakens to score a legendary hat-trick against a brilliant Brazil team in the second group stage.", impact: "The tournament expanded to 24 teams. Italy's tactical triumph over arguably the greatest team never to win a World Cup changed the game's evolution.", image: "/images/historic/wc_1982.jpg" },
  { id: "1978", year: "1978", champion: "Argentina", host: "Argentina", runnerUp: "Netherlands", title: "Ticker-Tape Triumph", description: "Mario Kempes stars as the host nation secures its first World Cup amidst a sea of blue and white.", story: "Mario Kempes scoring twice in a breathtaking, ticker-tape covered final at the Estadio Monumental in Buenos Aires.", impact: "Argentina's first World Cup victory, achieved on home soil amidst an intense political backdrop, establishing them as a global superpower.", image: "/images/historic/wc_1978.jpg" },
  { id: "1974", year: "1974", champion: "West Germany", host: "West Germany", runnerUp: "Netherlands", title: "The Total Football Revolution", description: "West Germany's resilience overcomes the brilliant, revolutionary 'Total Football' of Cruyff's Netherlands.", story: "The introduction of Johan Cruyff's mesmerizing 'Total Football,' only to be defeated in the final by Gerd Müller's clinical finishing.", impact: "A tactical revolution. 'Total Football' permanently changed how the game was played and conceptualized.", image: "/images/historic/wc_1974.jpg" },
  { id: "1970", year: "1970", champion: "Brazil", host: "Mexico", runnerUp: "Italy", title: "The Beautiful Team", description: "Pelé bows out in style as the greatest international squad ever assembled dominates the world in vibrant color.", story: "Carlos Alberto's sensational, flowing team goal in the final, crowning a dominant Brazilian performance that felt like art.", impact: "The first World Cup broadcast globally in color. Brazil's 1970 squad is widely considered the greatest international team ever assembled.", image: "/images/historic/wc_1970.jpg" },
  { id: "1966", year: "1966", champion: "England", host: "England", runnerUp: "West Germany", title: "Glory at Wembley", description: "Geoff Hurst's historic hat-trick secures England's only World Cup victory on a legendary afternoon at Wembley.", story: "Geoff Hurst scoring the only hat-trick in a World Cup final (a record held until 2022) and the infamous 'Russian linesman' controversial goal.", impact: "England's first and only major international triumph, turning football's inventors into its undisputed champions on home soil.", image: "/images/historic/wc_1966.jpg" },
  { id: "1962", year: "1962", champion: "Brazil", host: "Chile", runnerUp: "Czechoslovakia", title: "The Joy of the People", description: "With Pelé sidelined, Garrincha mesmerizes the world and secures back-to-back titles for a dominant Brazil.", story: "With Pelé injured early in the tournament, Garrincha steps out of his shadow to mesmerize defenses and carry Brazil to the title.", impact: "Cemented Brazil's era of absolute dominance and showcased Garrincha's unparalleled dribbling ability and joy to the world.", image: "/images/historic/wc_1962.jpg" },
  { id: "1958", year: "1958", champion: "Brazil", host: "Sweden", runnerUp: "Sweden", title: "A King is Born", description: "A 17-year-old Pelé introduces himself to the world, leading Brazil to their first-ever World Cup triumph.", story: "The sudden emergence of a 17-year-old Pelé, who scores a brilliant volley in the final while weeping tears of joy at the final whistle.", impact: "The birth of a legend. Pelé becomes football's first true global superstar, and Brazil wins its first World Cup, erasing the trauma of 1950.", image: "/images/historic/wc_1958.jpg" },
  { id: "1954", year: "1954", champion: "West Germany", host: "Switzerland", runnerUp: "Hungary", title: "The Miracle of Bern", description: "West Germany stages an impossible comeback to defeat the seemingly invincible Hungarian 'Magical Magyars'.", story: "West Germany recovers from an early 2-0 deficit in the pouring rain to defeat the seemingly invincible Hungarian squad.", impact: "One of the greatest upsets in sports history. Hungary had not lost a match in four years.", image: "/images/historic/wc_1954.jpg" },
  { id: "1950", year: "1950", champion: "Uruguay", host: "Brazil", runnerUp: "Brazil", title: "The Maracanã Silence", description: "Uruguay stuns a nation of 200,000 fans in the Maracanã, delivering the most shocking conclusion in World Cup history.", story: "The 'Maracanazo.' Uruguay stuns nearly 200,000 confident Brazilian fans at the Maracanã to win 2-1 in the decisive final group match.", impact: "A profound national tragedy for Brazil that redefined their football culture, and Uruguay's second world title achieved against staggering odds.", image: "/images/historic/wc_1950.jpg" },
  { id: "1938", year: "1938", champion: "Italy", host: "France", runnerUp: "Hungary", title: "The Final Pre-War Triumph", description: "Vittorio Pozzo's Italy becomes the first nation to defend their crown as the shadows of war gather over Europe.", story: "Mastermind manager Vittorio Pozzo guides a disciplined Italian side to become the first team to successfully defend the World Cup title.", impact: "The last World Cup before a 12-year hiatus caused by the outbreak of World War II, played under the heavy, looming shadow of global conflict.", image: "/images/historic/wc_1938.jpg" },
  { id: "1934", year: "1934", champion: "Italy", host: "Italy", runnerUp: "Czechoslovakia", title: "Glory on Home Soil", description: "Italy triumphs in Europe's first World Cup, relying on Vittorio Pozzo's tactical mastery to lift the trophy.", story: "Italy triumphs in extra time under immense pressure to succeed on home soil, pioneering the Metodo tactical system.", impact: "The first World Cup held in Europe introduced a pure knockout format and crowned the first European champion.", image: "/images/historic/wc_1934.jpg" },
  { id: "1930", year: "1930", champion: "Uruguay", host: "Uruguay", runnerUp: "Argentina", title: "The Dawn of a Legacy", description: "The beautiful game enters a new era as Uruguay hosts and wins the inaugural World Cup tournament.", story: "The inaugural World Cup final, where Héctor Castro, playing without a right forearm, scores Uruguay's final goal in a 4-2 victory.", impact: "The tournament that started it all. Only 13 teams participated, crossing oceans by boat, culminating in the host nation lifting the very first trophy.", image: "/images/historic/wc_1930.jpg" },
];

function JourneyHub() {
  return (
    <PageShell>
      <PageHeader title="World Cup Journey" subtitle="Relive the defining stories of the modern World Cup" hideSeasonSelector />
      
      <div className="flex flex-col gap-5">
        {JOURNEYS.map((j) => (
          <Link
            key={j.id}
            to="/journey/$year"
            params={{ year: j.id }}
            className="group relative block overflow-hidden rounded-3xl bg-[#111111] border border-border-subtle aspect-[16/9] w-full transition-transform active:scale-[0.98]"
          >
            <img 
              src={j.image} 
              alt={`${j.year} World Cup`} 
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
            
            <div className="relative z-20 flex h-full flex-col justify-between p-6">
              <div className="flex justify-between items-start">
                <div className="text-[11px] font-bold tracking-widest text-[#1C1C1E] dark:text-white/80 uppercase rounded-full bg-white/95 dark:bg-black/40 backdrop-blur-md px-3 py-1 border border-[#D1D1D6] dark:border-white/10 shadow-sm">
                  {j.host}
                </div>
              </div>
              
              <div>
                <div className="text-[13px] font-semibold tracking-wider text-white/80 mb-1">
                  {j.year} CHAMPIONS
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">{j.champion}</h2>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 group-hover:text-white transition-colors">
                  Relive the Journey
                  <ChevronRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
