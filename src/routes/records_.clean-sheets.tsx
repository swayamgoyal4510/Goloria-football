import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { PLAYER_DETAILS } from "@/lib/player-stats";
import { PLAYERS } from "@/lib/players";
import { Trophy, Medal, Clock } from "lucide-react";
import { RecordCard, RecordEntry, getCountryCode } from "@/components/records/RecordCard";

export const Route = createFileRoute("/records_/clean-sheets")({
  component: CleanSheetsPage,
});

type SortOption = "cs-desc" | "ratio-desc" | "matches-desc";

function CleanSheetsPage() {
  const [sortBy, setSortBy] = useState<SortOption>("cs-desc");

  const rawData = useMemo(() => {
    const list: (RecordEntry & { rawMatches: number; rawCS: number; rawRatio: number })[] = [];
    
    for (const [id, stats] of Object.entries(PLAYER_DETAILS)) {
      if (!stats.career.cleanSheets || stats.career.cleanSheets < 3) continue; // Only historical top GKs
      
      const playerInfo = PLAYERS.find(p => p.id === id);
      if (!playerInfo) continue;

      const cs = stats.career.cleanSheets;
      const matches = stats.career.matchesPlayed || 1;
      const ratio = cs / matches;
      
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
        mainStatValue: cs,
        mainStatLabel: "Clean Sheets",
        secondaryStats: [
          { label: "Matches", value: matches },
          { label: "CS Ratio", value: ratio.toFixed(2) },
          { label: "Tourneys", value: stats.tournaments.length }
        ],
        activeYears,
        profileSummary: stats.legacy.summary,
        rawMatches: matches,
        rawCS: cs,
        rawRatio: ratio
      });
    }
    return list;
  }, []);

  const processedData = useMemo(() => {
    const result = [...rawData];

    result.sort((a, b) => {
      if (sortBy === "cs-desc") {
        if (b.rawCS !== a.rawCS) return b.rawCS - a.rawCS;
        return a.rawMatches - b.rawMatches; // Tie-breaker: fewer matches
      }
      if (sortBy === "ratio-desc") return b.rawRatio - a.rawRatio;
      if (sortBy === "matches-desc") return b.rawMatches - a.rawMatches;
      return 0;
    });

    return result.map((item, idx) => {
      let val: string | number = item.rawCS;
      let lbl = "Clean Sheets";
      if (sortBy === "matches-desc") {
        val = item.rawMatches;
        lbl = "Matches";
      } else if (sortBy === "ratio-desc") {
        val = item.rawRatio.toFixed(2);
        lbl = "Ratio";
      }
      return {
        ...item,
        rank: idx + 1,
        mainStatValue: val,
        mainStatLabel: lbl
      };
    });
  }, [rawData, sortBy]);

  const topRatioPlayer = [...rawData].sort((a, b) => b.rawRatio - a.rawRatio)[0];
  const recordHolder = [...rawData].sort((a, b) => b.rawCS - a.rawCS)[0];

  return (
    <PageShell>
      <PageHeader 
        title="Most Clean Sheets" 
        subtitle="The greatest goalkeepers in history" 
        hideSeasonSelector 
        backTo="/records" 
      />

      <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground bg-card border border-border-subtle rounded-xl px-3 py-2.5">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Trophy className="w-3.5 h-3.5 text-primary" />
          <span>Record Holder: <span className="font-semibold text-foreground">{recordHolder?.playerName} ({recordHolder?.rawCS})</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Medal className="w-3.5 h-3.5 text-blue-500" />
          <span>Best Ratio: <span className="font-semibold text-foreground">{topRatioPlayer?.playerName} ({topRatioPlayer?.rawRatio.toFixed(2)})</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 text-emerald-500" />
          <span>Most Active Era: <span className="font-semibold text-foreground">Historic (1970–2006)</span></span>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(["cs-desc", "ratio-desc", "matches-desc"] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => setSortBy(opt)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold whitespace-nowrap transition-colors ${
              sortBy === opt 
                ? "bg-foreground text-background" 
                : "bg-[var(--card)] border border-border-subtle text-muted-foreground hover:bg-hover hover:text-foreground"
            }`}
          >
            {opt === "cs-desc" ? "Clean Sheets" : opt === "ratio-desc" ? "Ratio" : "Matches"}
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
