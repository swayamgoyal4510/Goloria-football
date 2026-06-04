import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { Shield, MapPin, Calendar } from "lucide-react";
import { getCountryCode } from "@/components/records/RecordCard";

export const Route = createFileRoute("/records_/golden-glove")({
  component: GoldenGlovePage,
});

const GOLDEN_GLOVE_DATA = [
  { year: 2022, winner: "Emiliano Martínez", country: "Argentina", host: "Qatar", summary: "Crucial penalty shootout saves led Argentina to the title." },
  { year: 2018, winner: "Thibaut Courtois", country: "Belgium", host: "Russia", summary: "Averaged over 3 saves per game to help Belgium to third place." },
  { year: 2014, winner: "Manuel Neuer", country: "Germany", host: "Brazil", summary: "Redefined the sweeper-keeper role while winning the World Cup." },
  { year: 2010, winner: "Iker Casillas", country: "Spain", host: "South Africa", summary: "Conceded only 2 goals and famously saved Robben's 1-on-1 in the final." },
  { year: 2006, winner: "Gianluigi Buffon", country: "Italy", host: "Germany", summary: "Kept 5 clean sheets, conceding only an own goal and a penalty." },
  { year: 2002, winner: "Oliver Kahn", country: "Germany", host: "South Korea & Japan", summary: "First and only goalkeeper to also win the Golden Ball." },
  { year: 1998, winner: "Fabien Barthez", country: "France", host: "France", summary: "Conceded just 2 goals in 7 games on home soil." },
  { year: 1994, winner: "Michel Preud'homme", country: "Belgium", host: "United States", summary: "The inaugural winner of the Lev Yashin Award." }
];

type SortOption = "year-desc" | "year-asc";

function GoldenGlovePage() {
  const [sortBy, setSortBy] = useState<SortOption>("year-desc");

  const processedData = useMemo(() => {
    const list = [...GOLDEN_GLOVE_DATA];

    list.sort((a, b) => {
      if (sortBy === "year-desc") return b.year - a.year;
      if (sortBy === "year-asc") return a.year - b.year;
      return 0;
    });

    return list;
  }, [sortBy]);

  // Insights
  const inauguralWinner = "Michel Preud'homme (1994)";
  const mostAwardsNation = "Belgium (2)";

  return (
    <PageShell>
      <PageHeader 
        title="Golden Glove Winners" 
        subtitle="The best goalkeepers of each tournament since 1994" 
        hideSeasonSelector 
        backTo="/records" 
      />

      <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground bg-card border border-border-subtle rounded-xl px-3 py-2.5">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Shield className="w-3.5 h-3.5 text-primary" />
          <span>Inaugural Winner: <span className="font-semibold text-foreground">{inauguralWinner}</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Flag code="BEL" className="!h-3 !w-4 !rounded-[2px]" />
          <span>Most by Nation: <span className="font-semibold text-foreground">{mostAwardsNation}</span></span>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(["year-desc", "year-asc"] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => setSortBy(opt)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold whitespace-nowrap transition-colors ${
              sortBy === opt 
                ? "bg-foreground text-background" 
                : "bg-[var(--card)] border border-border-subtle text-muted-foreground hover:bg-hover hover:text-foreground"
            }`}
          >
            {opt === "year-desc" ? "Newest" : "Oldest"}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {processedData.map(award => {
          const code = getCountryCode(award.country);
          return (
            <div key={award.year} className="relative rounded-2xl bg-[var(--card)] border border-border-subtle overflow-hidden flex flex-col p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-zinc-500/10 text-zinc-400 font-black text-sm shrink-0">
                  {award.year}
                </div>
                
                <div className="flex-1 min-w-0 pt-0.5">
                  <h2 className="text-base font-bold text-foreground leading-tight truncate">{award.winner}</h2>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Flag code={code} className="!h-3.5 !w-5 !rounded-[2px] object-cover ring-1 ring-border-subtle shrink-0" />
                    <span className="text-xs font-medium text-muted-foreground truncate">{award.country}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <Shield className="w-5 h-5 text-zinc-400 inline-block fill-zinc-400/20" />
                </div>
              </div>

              <p className="text-xs text-foreground/90 leading-snug font-medium mb-3">
                {award.summary}
              </p>

              <div className="mt-auto pt-3 border-t border-border-subtle flex items-center text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                <MapPin className="w-3 h-3 mr-1" /> Host: {award.host}
              </div>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
