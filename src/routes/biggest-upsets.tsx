import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { getFlagUrl } from "@/lib/flag-mapper";

export const Route = createFileRoute("/biggest-upsets")({
  component: BiggestUpsetsPage,
});

const UPSETS = [
  {
    tla1: "KSA", team1: "Saudi Arabia",
    score: "2-1",
    tla2: "ARG", team2: "Argentina",
    year: "2022",
    summary: "Salem Al-Dawsari's spectacular curling winner stunned the eventual champions in their opening match.",
    context: "Argentina came into the tournament on a 36-match unbeaten streak and were heavy favorites to win the World Cup.",
    shockFactor: "Saudi Arabia was ranked 51st in the world playing against Messi's star-studded squad.",
    impact: "Forced Argentina to treat every remaining group game as a knockout match, forging the resilience that won them the tournament.",
  },
  {
    tla1: "SEN", team1: "Senegal",
    score: "1-0",
    tla2: "FRA", team2: "France",
    year: "2002",
    summary: "Papa Bouba Diop scrambled in the only goal to defeat the reigning World and European champions.",
    context: "The tournament opener in Seoul. France were defending champions playing without the injured Zinedine Zidane.",
    shockFactor: "Senegal was making their absolute World Cup debut against a team considered invincible.",
    impact: "France crashed out in the group stage without scoring a single goal, establishing the 'Champions Curse'.",
  },
  {
    tla1: "CMR", team1: "Cameroon",
    score: "1-0",
    tla2: "ARG", team2: "Argentina",
    year: "1990",
    summary: "François Omam-Biyik's header somehow squeezed past Nery Pumpido, despite Cameroon finishing with nine men.",
    context: "The opening match of Italia 90. Argentina were the defending champions led by Diego Maradona.",
    shockFactor: "African teams were still widely underestimated, and Argentina was the reigning global superpower.",
    impact: "Cameroon became the first African team to reach the quarter-finals, changing global perception of African football.",
  },
  {
    tla1: "ALG", team1: "Algeria",
    score: "2-1",
    tla2: "GER", team2: "West Germany",
    year: "1982",
    summary: "Rabah Madjer and Lakhdar Belloumi scored to shock the reigning European champions.",
    context: "West German players had arrogantly claimed they would 'dedicate their seventh goal to their wives' before the match.",
    shockFactor: "Algeria was a complete unknown playing their first World Cup against a historic giant.",
    impact: "Led directly to the 'Disgrace of Gijón', forcing FIFA to mandate simultaneous final group stage matches forever.",
  },
  {
    tla1: "PRK", team1: "North Korea",
    score: "1-0",
    tla2: "ITA", team2: "Italy",
    year: "1966",
    summary: "Pak Doo-ik's strike eliminated the two-time champions in the final group match.",
    context: "Italy only needed a draw to advance, while North Korea was expected to be the whipping boys of the group.",
    shockFactor: "Professional Italian superstars were beaten by absolute amateurs from an isolated nation.",
    impact: "North Korea became the first Asian team to advance past the first round. Italian players were pelted with tomatoes upon returning home.",
  },
  {
    tla1: "USA", team1: "USA",
    score: "1-0",
    tla2: "ENG", team2: "England",
    year: "1950",
    summary: "Joe Gaetjens' diving header earned the U.S. an impossible victory in Belo Horizonte.",
    context: "England were making their World Cup debut, widely considered the 'Kings of Football'. The US team consisted of mailmen and dishwashers.",
    shockFactor: "The result was so absurd that British newspapers assumed it was a typo and printed that England had won 10-1.",
    impact: "Remains the most legendary upset in American soccer history, permanently altering English football hubris.",
  }
];

function BiggestUpsetsPage() {
  return (
    <PageShell>
      <PageHeader title="Biggest Upsets" subtitle="Iconic giant-killings that shook the football world" hideSeasonSelector showBackButton />
      
      <div className="flex flex-col gap-3 mt-4">
        {UPSETS.map((upset, index) => (
          <div key={index} className="rounded-xl bg-[var(--card)] border border-border-subtle overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            {/* Premium Header: Charcoal & Graphite */}
            <div className="relative bg-zinc-950 p-3 sm:p-4 overflow-hidden border-b border-zinc-800">
              {/* Subtle Stadium/Poster Effect */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800/40 via-transparent to-transparent opacity-80" />
              
              <div className="relative flex flex-col items-center justify-center space-y-2">
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500/90 shadow-black drop-shadow-md">
                  World Cup {upset.year}
                </div>
                
                <div className="grid grid-cols-[1fr_auto_auto_auto_1fr] items-center w-full gap-1.5 sm:gap-2">
                  {/* Col 1: Team 1 */}
                  <div className="flex flex-col items-end justify-center min-w-0 pr-1 sm:pr-2">
                    <span className="text-zinc-100 font-bold text-[13px] sm:text-base tracking-tight shadow-black drop-shadow-md leading-tight text-center">
                      {upset.team1}
                    </span>
                  </div>
                  
                  {/* Col 2: Flag 1 */}
                  <div className="flex items-center justify-center">
                    {getFlagUrl(upset.tla1) ? (
                      <img 
                        src={getFlagUrl(upset.tla1)!} 
                        alt={`${upset.team1} flag`} 
                        className="w-6 h-4 sm:w-8 sm:h-5 object-cover rounded-[2px] shadow-sm bg-zinc-800"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    ) : (
                      <div className="w-6 h-4 sm:w-8 sm:h-5"></div>
                    )}
                  </div>
                  
                  {/* Col 3: Score */}
                  <div className="flex items-center justify-center px-1 sm:px-2 min-w-[50px]">
                    <span className="text-zinc-500 font-bold text-sm sm:text-base tracking-widest whitespace-nowrap">
                      {upset.score}
                    </span>
                  </div>
                  
                  {/* Col 4: Flag 2 */}
                  <div className="flex items-center justify-center">
                    {getFlagUrl(upset.tla2) ? (
                      <img 
                        src={getFlagUrl(upset.tla2)!} 
                        alt={`${upset.team2} flag`} 
                        className="w-6 h-4 sm:w-8 sm:h-5 object-cover rounded-[2px] shadow-sm bg-zinc-800"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    ) : (
                      <div className="w-6 h-4 sm:w-8 sm:h-5"></div>
                    )}
                  </div>
                  
                  {/* Col 5: Team 2 */}
                  <div className="flex flex-col items-start justify-center min-w-0 pl-1 sm:pl-2">
                    <span className="text-zinc-100 font-bold text-[13px] sm:text-base tracking-tight shadow-black drop-shadow-md leading-tight text-center">
                      {upset.team2}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ultra-Compact Content */}
            <div className="p-3 space-y-2">
              <div className="flex items-start gap-2 rounded bg-amber-500/5 border border-amber-500/10 p-2">
                <div className="w-0.5 h-full bg-amber-500/80 rounded-full shrink-0 self-stretch"></div>
                <p className="text-xs font-semibold text-foreground/90 leading-snug">
                  {upset.shockFactor}
                </p>
              </div>

              <div className="flex flex-col gap-1 px-1">
                <p className="text-[11px] text-muted-foreground leading-snug">
                  <span className="font-semibold text-foreground/70">Context:</span> {upset.context} {upset.summary}
                </p>
                <p className="text-[11px] text-muted-foreground leading-snug">
                  <span className="font-semibold text-foreground/70">Legacy:</span> {upset.impact}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

