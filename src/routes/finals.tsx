import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";

export const Route = createFileRoute("/finals")({
  component: FinalsPage,
});

const ALL_FINALS = [
  { year: "2022", host: "Qatar", winner: "Argentina", winnerCode: "ARG", runnerUp: "France", runnerUpCode: "FRA", score: "3-3 (4-2 p)" },
  { year: "2018", host: "Russia", winner: "France", winnerCode: "FRA", runnerUp: "Croatia", runnerUpCode: "CRO", score: "4-2" },
  { year: "2014", host: "Brazil", winner: "Germany", winnerCode: "GER", runnerUp: "Argentina", runnerUpCode: "ARG", score: "1-0 (aet)" },
  { year: "2010", host: "South Africa", winner: "Spain", winnerCode: "ESP", runnerUp: "Netherlands", runnerUpCode: "NED", score: "1-0 (aet)" },
  { year: "2006", host: "Germany", winner: "Italy", winnerCode: "ITA", runnerUp: "France", runnerUpCode: "FRA", score: "1-1 (5-3 p)" },
  { year: "2002", host: "South Korea/Japan", winner: "Brazil", winnerCode: "BRA", runnerUp: "Germany", runnerUpCode: "GER", score: "2-0" },
  { year: "1998", host: "France", winner: "France", winnerCode: "FRA", runnerUp: "Brazil", runnerUpCode: "BRA", score: "3-0" },
  { year: "1994", host: "United States", winner: "Brazil", winnerCode: "BRA", runnerUp: "Italy", runnerUpCode: "ITA", score: "0-0 (3-2 p)" },
  { year: "1990", host: "Italy", winner: "West Germany", winnerCode: "GER", runnerUp: "Argentina", runnerUpCode: "ARG", score: "1-0" },
  { year: "1986", host: "Mexico", winner: "Argentina", winnerCode: "ARG", runnerUp: "West Germany", runnerUpCode: "GER", score: "3-2" },
  { year: "1982", host: "Spain", winner: "Italy", winnerCode: "ITA", runnerUp: "West Germany", runnerUpCode: "GER", score: "3-1" },
  { year: "1978", host: "Argentina", winner: "Argentina", winnerCode: "ARG", runnerUp: "Netherlands", runnerUpCode: "NED", score: "3-1 (aet)" },
  { year: "1974", host: "West Germany", winner: "West Germany", winnerCode: "GER", runnerUp: "Netherlands", runnerUpCode: "NED", score: "2-1" },
  { year: "1970", host: "Mexico", winner: "Brazil", winnerCode: "BRA", runnerUp: "Italy", runnerUpCode: "ITA", score: "4-1" },
  { year: "1966", host: "England", winner: "England", winnerCode: "ENG", runnerUp: "West Germany", runnerUpCode: "GER", score: "4-2 (aet)" },
  { year: "1962", host: "Chile", winner: "Brazil", winnerCode: "BRA", runnerUp: "Czechoslovakia", runnerUpCode: "CZE", score: "3-1" },
  { year: "1958", host: "Sweden", winner: "Brazil", winnerCode: "BRA", runnerUp: "Sweden", runnerUpCode: "SWE", score: "5-2" },
  { year: "1954", host: "Switzerland", winner: "West Germany", winnerCode: "GER", runnerUp: "Hungary", runnerUpCode: "HUN", score: "3-2" },
  { year: "1950", host: "Brazil", winner: "Uruguay", winnerCode: "URU", runnerUp: "Brazil", runnerUpCode: "BRA", score: "2-1" },
  { year: "1938", host: "France", winner: "Italy", winnerCode: "ITA", runnerUp: "Hungary", runnerUpCode: "HUN", score: "4-2" },
  { year: "1934", host: "Italy", winner: "Italy", winnerCode: "ITA", runnerUp: "Czechoslovakia", runnerUpCode: "CZE", score: "2-1 (aet)" },
  { year: "1930", host: "Uruguay", winner: "Uruguay", winnerCode: "URU", runnerUp: "Argentina", runnerUpCode: "ARG", score: "4-2" },
];

function FinalsPage() {
  return (
    <PageShell>
      <PageHeader title="World Cup Finals" subtitle="Every final since 1930" showBackButton hideSeasonSelector fallbackRoute="/explore" />

      <div className="flex flex-col gap-3">
        {ALL_FINALS.map((match) => (
          <div key={match.year} className="bg-[var(--card)] border border-border-subtle rounded-3xl p-4 transition-colors hover:bg-hover flex flex-col relative overflow-hidden">
            {/* Year & Host Header */}
            <div className="flex items-center justify-between mb-3 border-b border-border-subtle pb-2">
              <span className="text-[12px] font-bold text-muted-foreground tracking-widest">{match.year}</span>
              <span className="text-[11px] text-muted-foreground font-medium uppercase tracking-wider">Host: {match.host}</span>
            </div>

            {/* Teams & Score */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 w-[40%]">
                <Flag code={match.winnerCode} className="w-8 h-8 rounded-full border border-border-subtle shrink-0" />
                <span className="text-[15px] font-bold text-foreground truncate">{match.winner}</span>
              </div>
              
              <div className="flex flex-col items-center justify-center shrink-0 w-[20%]">
                <div className="bg-foreground text-background px-2 py-0.5 rounded-full text-[12px] font-bold mb-1 shadow-sm">
                  {match.score.split(" ")[0]}
                </div>
                {match.score.includes("(") && (
                  <span className="text-[9px] font-bold text-muted-foreground">{match.score.split(" ").slice(1).join(" ")}</span>
                )}
              </div>

              <div className="flex items-center gap-3 w-[40%] justify-end">
                <span className="text-[15px] font-semibold text-muted-foreground truncate">{match.runnerUp}</span>
                <Flag code={match.runnerUpCode} className="w-8 h-8 rounded-full border border-border-subtle shrink-0 opacity-80 grayscale-[20%]" />
              </div>
            </div>
            
            {/* Crown icon behind winner */}
            <div className="absolute top-[48px] left-[10px] text-yellow-500/20 pointer-events-none">
               <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"></path></svg>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center py-6">
        <p className="text-xs text-muted-foreground font-medium">Showing all {ALL_FINALS.length} World Cup Finals</p>
      </div>
    </PageShell>
  );
}
