import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { Trophy, Medal, Award } from "lucide-react";
import { RecordCard, RecordEntry, getCountryCode } from "@/components/records/RecordCard";

export const Route = createFileRoute("/records_/most-decorated")({
  component: MostDecoratedPage,
});

// Calculate total awards (Titles + Golden Balls + Golden Boots)
const DECORATED_PLAYERS_DATA = [
  { id: "pele", player: "Pelé", country: "Brazil", titles: 3, goldenBalls: 1, goldenBoots: 0, summary: "The only player to win three World Cups. Retroactively awarded the 1970 Golden Ball." },
  { id: "ronaldo", player: "Ronaldo", country: "Brazil", titles: 2, goldenBalls: 1, goldenBoots: 1, summary: "Won two World Cups, the 1998 Golden Ball, and the 2002 Golden Boot." },
  { id: "garrincha", player: "Garrincha", country: "Brazil", titles: 2, goldenBalls: 1, goldenBoots: 1, summary: "Carried Brazil to the 1962 title, winning both the Golden Ball and Golden Boot." },
  { id: "rossi", player: "Paolo Rossi", country: "Italy", titles: 1, goldenBalls: 1, goldenBoots: 1, summary: "Completed a clean sweep of team and individual awards in 1982." },
  { id: "kempes", player: "Mario Kempes", country: "Argentina", titles: 1, goldenBalls: 1, goldenBoots: 1, summary: "The hero of 1978, securing the title, top scorer, and best player awards." },
  { id: "messi", player: "Lionel Messi", country: "Argentina", titles: 1, goldenBalls: 2, goldenBoots: 0, summary: "The only player to win two Golden Balls, finally adding the World Cup trophy in 2022." },
  { id: "cafu", player: "Cafu", country: "Brazil", titles: 2, goldenBalls: 0, goldenBoots: 0, summary: "The only player to appear in three consecutive World Cup finals, winning two." },
  { id: "passarella", player: "Daniel Passarella", country: "Argentina", titles: 2, goldenBalls: 0, goldenBoots: 0, summary: "Captain in 1978 and part of the 1986 squad, Argentina's only two-time winner." }
];

type SortOption = "total-desc" | "titles-desc";

function MostDecoratedPage() {
  const [sortBy, setSortBy] = useState<SortOption>("total-desc");

  const rawData = useMemo(() => {
    return DECORATED_PLAYERS_DATA.map(player => {
      const totalAwards = player.titles + player.goldenBalls + player.goldenBoots;
      
      const secondaryStats = [];
      if (player.titles > 0) secondaryStats.push({ label: "World Cups", value: player.titles });
      if (player.goldenBalls > 0) secondaryStats.push({ label: "Golden Balls", value: player.goldenBalls });
      if (player.goldenBoots > 0) secondaryStats.push({ label: "Golden Boots", value: player.goldenBoots });

      return {
        id: player.id,
        rank: 0,
        playerName: player.player,
        country: player.country,
        countryCode: getCountryCode(player.country),
        initials: player.player.substring(0, 2).toUpperCase(),
        image: null,
        mainStatValue: totalAwards,
        mainStatLabel: "Overall Honors",
        secondaryStats,
        activeYears: "Historic",
        profileSummary: player.summary,
        rawTitles: player.titles,
        rawTotal: totalAwards
      };
    });
  }, []);

  const processedData = useMemo(() => {
    let result = [...rawData];

    result.sort((a, b) => {
      if (sortBy === "total-desc") {
        if (b.rawTotal !== a.rawTotal) return b.rawTotal - a.rawTotal;
        return b.rawTitles - a.rawTitles; // Tie-breaker: More World Cups
      }
      if (sortBy === "titles-desc") {
        if (b.rawTitles !== a.rawTitles) return b.rawTitles - a.rawTitles;
        return b.rawTotal - a.rawTotal;
      }
      return 0;
    });

    let fullSorted = [...rawData].sort((a, b) => {
      if (sortBy === "total-desc") {
        if (b.rawTotal !== a.rawTotal) return b.rawTotal - a.rawTotal;
        return b.rawTitles - a.rawTitles;
      }
      if (sortBy === "titles-desc") {
        if (b.rawTitles !== a.rawTitles) return b.rawTitles - a.rawTitles;
        return b.rawTotal - a.rawTotal;
      }
      return 0;
    });
    
    fullSorted.forEach((item, idx) => {
      const inResult = result.find(r => r.id === item.id);
      if (inResult) {
        inResult.rank = idx + 1;
      }
    });

    // Dynamically adjust mainStatValue and mainStatLabel based on the selected tab
    return result.map(item => ({
      ...item,
      mainStatValue: sortBy === "total-desc" ? item.rawTotal : item.rawTitles,
      mainStatLabel: sortBy === "total-desc" ? "Overall Honors" : "World Cups"
    }));
  }, [rawData, sortBy]);

  const topDecorated = [...rawData].sort((a, b) => b.rawTotal - a.rawTotal)[0];
  const mostTitles = [...rawData].sort((a, b) => b.rawTitles - a.rawTitles)[0];

  return (
    <PageShell>
      <PageHeader 
        title="Most Decorated Players" 
        subtitle="Legends with the most World Cup honors" 
        hideSeasonSelector 
        backTo="/records" 
      />

      <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground bg-card border border-border-subtle rounded-xl px-3 py-2.5">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Award className="w-3.5 h-3.5 text-primary" />
          <span>Most Honors: <span className="font-semibold text-foreground">{topDecorated?.playerName} ({topDecorated?.rawTotal})</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Trophy className="w-3.5 h-3.5 text-yellow-500" />
          <span>Most Trophies: <span className="font-semibold text-foreground">{mostTitles?.playerName} ({mostTitles?.rawTitles})</span></span>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(["total-desc", "titles-desc"] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => setSortBy(opt)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold whitespace-nowrap transition-colors ${
              sortBy === opt 
                ? "bg-foreground text-background" 
                : "bg-[var(--card)] border border-border-subtle text-muted-foreground hover:bg-hover hover:text-foreground"
            }`}
          >
            {opt === "total-desc" ? "Overall Honors" : "Most Trophies"}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {processedData.map(player => (
          <RecordCard key={player.id} entry={player} />
        ))}
      </div>
    </PageShell>
  );
}
