import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { PLAYER_DETAILS } from "@/lib/player-stats";
import { PLAYERS } from "@/lib/players";
import { Trophy, Medal, Clock } from "lucide-react";
import { RecordCard, RecordEntry, getCountryCode } from "@/components/records/RecordCard";

export const Route = createFileRoute("/records_/most-assists")({
  component: MostAssistsPage,
});

type SortOption = "assists-desc" | "apg-desc" | "matches-desc";

function MostAssistsPage() {
  const [sortBy, setSortBy] = useState<SortOption>("assists-desc");

  // 1. Process Raw Data
  const rawData = useMemo(() => {
    const list: (RecordEntry & { rawMatches: number; rawApg: number; rawAssists: number })[] = [];
    
    for (const [id, stats] of Object.entries(PLAYER_DETAILS)) {
      if (!stats.career.assists || stats.career.assists < 4) continue; // Only historical top assisters (>= 4 assists)
      
      const playerInfo = PLAYERS.find(p => p.id === id);
      if (!playerInfo) continue;

      const assists = stats.career.assists;
      const matches = stats.career.matchesPlayed || 1;
      const apg = assists / matches;
      
      const activeYears = stats.tournaments.map(t => t.year).sort().join(', ');
      const initials = playerInfo.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

      list.push({
        id,
        rank: 0, 
        playerName: playerInfo.name,
        country: playerInfo.country,
        countryCode: getCountryCode(playerInfo.country),
        initials,
        image: playerInfo.image || null,
        mainStatValue: assists,
        mainStatLabel: "Assists",
        secondaryStats: [
          { label: "Matches", value: matches },
          { label: "Per Game", value: apg.toFixed(2) },
          { label: "Tourneys", value: stats.tournaments.length }
        ],
        activeYears,
        profileSummary: stats.legacy.summary,
        rawMatches: matches,
        rawApg: apg,
        rawAssists: assists
      });
    }
    return list;
  }, []);

  // 2. Sort Data
  const processedData = useMemo(() => {
    const result = [...rawData];

    result.sort((a, b) => {
      if (sortBy === "assists-desc") {
        if (b.rawAssists !== a.rawAssists) return b.rawAssists - a.rawAssists;
        return a.rawMatches - b.rawMatches; // Tie-breaker: fewer matches
      }
      if (sortBy === "matches-desc") return b.rawMatches - a.rawMatches;
      if (sortBy === "apg-desc") return b.rawApg - a.rawApg;
      return 0;
    });

    return result.map((item, idx) => {
      let val: string | number = item.rawAssists;
      let lbl = "Assists";
      if (sortBy === "matches-desc") {
        val = item.rawMatches;
        lbl = "Matches";
      } else if (sortBy === "apg-desc") {
        val = item.rawApg.toFixed(2);
        lbl = "APG";
      }
      return {
        ...item,
        rank: idx + 1,
        mainStatValue: val,
        mainStatLabel: lbl
      };
    });
  }, [rawData, sortBy]);

  const topApgPlayer = [...rawData].sort((a, b) => b.rawApg - a.rawApg)[0];
  const recordHolder = [...rawData].sort((a, b) => b.rawAssists - a.rawAssists)[0];

  return (
    <PageShell>
      <PageHeader 
        title="Most Assists" 
        subtitle="The greatest playmakers in history" 
        hideSeasonSelector 
        backTo="/records" 
      />

      <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground bg-card border border-border-subtle rounded-xl px-3 py-2.5">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Trophy className="w-3.5 h-3.5 text-primary" />
          <span>Record Holder: <span className="font-semibold text-foreground">{recordHolder?.playerName} ({recordHolder?.rawAssists})</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Medal className="w-3.5 h-3.5 text-blue-500" />
          <span>Best Ratio: <span className="font-semibold text-foreground">{topApgPlayer?.playerName} ({topApgPlayer?.rawApg.toFixed(2)})</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 text-emerald-500" />
          <span>Most Active Era: <span className="font-semibold text-foreground">Historic (1958–2022)</span></span>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(["assists-desc", "apg-desc", "matches-desc"] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => setSortBy(opt)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold whitespace-nowrap transition-colors ${
              sortBy === opt 
                ? "bg-foreground text-background" 
                : "bg-[var(--card)] border border-border-subtle text-muted-foreground hover:bg-hover hover:text-foreground"
            }`}
          >
            {opt === "assists-desc" ? "Assists" : opt === "apg-desc" ? "APG" : "Matches"}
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
