import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { Star, MapPin, Calendar } from "lucide-react";
import { getCountryCode } from "@/components/records/RecordCard";

export const Route = createFileRoute("/records_/golden-ball")({
  component: GoldenBallPage,
});

const GOLDEN_BALL_DATA = [
  { year: 2022, winner: "Lionel Messi", country: "Argentina", host: "Qatar", summary: "Captained Argentina to glory and became the first player to win the award twice." },
  { year: 2018, winner: "Luka Modrić", country: "Croatia", host: "Russia", summary: "Led Croatia to their first ever World Cup final with incredible midfield mastery." },
  { year: 2014, winner: "Lionel Messi", country: "Argentina", host: "Brazil", summary: "Guided Argentina to the final, winning his first Golden Ball." },
  { year: 2010, winner: "Diego Forlán", country: "Uruguay", host: "South Africa", summary: "Scored spectacular goals and led Uruguay to an unexpected fourth-place finish." },
  { year: 2006, winner: "Zinedine Zidane", country: "France", host: "Germany", summary: "Rolled back the years to lead France to the final, despite the infamous ending." },
  { year: 2002, winner: "Oliver Kahn", country: "Germany", host: "South Korea & Japan", summary: "The only goalkeeper in history to win the Golden Ball." },
  { year: 1998, winner: "Ronaldo", country: "Brazil", host: "France", summary: "The most feared striker in the world, unplayable throughout the tournament." },
  { year: 1994, winner: "Romário", country: "Brazil", host: "United States", summary: "The catalyst for Brazil's fourth world title, combining flair with lethal finishing." },
  { year: 1990, winner: "Salvatore Schillaci", country: "Italy", host: "Italy", summary: "The surprise package who became a national hero on home soil." },
  { year: 1986, winner: "Diego Maradona", country: "Argentina", host: "Mexico", summary: "Perhaps the greatest individual tournament performance in World Cup history." },
  { year: 1982, winner: "Paolo Rossi", country: "Italy", host: "Spain", summary: "Returned from suspension to score crucial goals and lead Italy to the title." }
];

type SortOption = "year-desc" | "year-asc" | "nation-asc";

function GoldenBallPage() {
  const [sortBy, setSortBy] = useState<SortOption>("year-desc");

  const processedData = useMemo(() => {
    const list = [...GOLDEN_BALL_DATA];

    list.sort((a, b) => {
      if (sortBy === "year-desc") return b.year - a.year;
      if (sortBy === "year-asc") return a.year - b.year;
      if (sortBy === "nation-asc") {
        if (a.country === b.country) return b.year - a.year;
        return a.country.localeCompare(b.country);
      }
      return 0;
    });

    return list;
  }, [sortBy]);

  // Insights
  const multiWinners = "Lionel Messi (2)";
  const mostAwardsNation = "Argentina (3)";

  return (
    <PageShell>
      <PageHeader 
        title="Golden Ball Winners" 
        subtitle="The best players of each tournament since 1982" 
        hideSeasonSelector 
        backTo="/records" 
      />

      <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground bg-card border border-border-subtle rounded-xl px-3 py-2.5">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Star className="w-3.5 h-3.5 text-primary" />
          <span>Multiple Winner: <span className="font-semibold text-foreground">{multiWinners}</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Flag code="ARG" className="!h-3 !w-4 !rounded-[2px]" />
          <span>Most by Nation: <span className="font-semibold text-foreground">{mostAwardsNation}</span></span>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(["year-desc", "year-asc", "nation-asc"] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => setSortBy(opt)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold whitespace-nowrap transition-colors ${
              sortBy === opt 
                ? "bg-foreground text-background" 
                : "bg-[var(--card)] border border-border-subtle text-muted-foreground hover:bg-hover hover:text-foreground"
            }`}
          >
            {opt === "year-desc" ? "Newest" : opt === "year-asc" ? "Oldest" : "By Nation"}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {processedData.map(award => {
          const code = getCountryCode(award.country);
          return (
            <div key={award.year} className="relative rounded-2xl bg-[var(--card)] border border-border-subtle overflow-hidden flex flex-col p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary font-black text-sm shrink-0">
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
                  <Star className="w-5 h-5 text-yellow-500 inline-block fill-yellow-500/20" />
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
