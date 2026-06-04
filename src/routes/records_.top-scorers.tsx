import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { PLAYER_DETAILS } from "@/lib/player-stats";
import { PLAYERS } from "@/lib/players";
import { NATIONAL_TEAMS } from "@/lib/teams";
import { Trophy, Medal, Clock } from "lucide-react";

export const Route = createFileRoute("/records_/top-scorers")({
  component: TopScorersPage,
});

import { RecordCard, RecordEntry, getCountryCode } from "@/components/records/RecordCard";

type SortOption = "goals-desc" | "matches-desc" | "gpg-desc";

function TopScorersPage() {
  const [sortBy, setSortBy] = useState<SortOption>("goals-desc");

  // 1. Process Raw Data
  const rawData = useMemo(() => {
    const list: (RecordEntry & { rawMatches: number; rawGpg: number; rawGoals: number })[] = [];
    
    for (const [id, stats] of Object.entries(PLAYER_DETAILS)) {
      if (!stats.career.goals || stats.career.goals < 10) continue; // Only historical top scorers (>= 10 goals)
      
      const playerInfo = PLAYERS.find(p => p.id === id);
      if (!playerInfo) continue;

      const goals = stats.career.goals;
      const matches = stats.career.matchesPlayed || 1;
      const gpg = goals / matches;
      
      const activeYears = stats.tournaments.map(t => t.year).sort().join(', ');
      
      const initials = playerInfo.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

      list.push({
        id,
        rank: 0, // Will be computed after sorting
        playerName: playerInfo.name,
        country: playerInfo.country,
        countryCode: getCountryCode(playerInfo.country),
        initials,
        image: playerInfo.image || null,
        mainStatValue: goals,
        mainStatLabel: "Goals",
        secondaryStats: [
          { label: "Matches", value: matches },
          { label: "Per Game", value: gpg.toFixed(2) },
          { label: "Tourneys", value: stats.tournaments.length }
        ],
        activeYears,
        profileSummary: stats.legacy.summary,
        // Hidden fields for sorting
        rawMatches: matches,
        rawGpg: gpg,
        rawGoals: goals
      });
    }
    return list;
  }, []);

  // 2. Sort Data
  const processedData = useMemo(() => {
    const result = [...rawData];

    // Sort
    result.sort((a, b) => {
      if (sortBy === "goals-desc") {
        if (b.rawGoals !== a.rawGoals) return b.rawGoals - a.rawGoals;
        return a.rawMatches - b.rawMatches; // Tie-breaker: fewer matches
      }
      if (sortBy === "matches-desc") return b.rawMatches - a.rawMatches;
      if (sortBy === "gpg-desc") return b.rawGpg - a.rawGpg;
      return 0;
    });

    return result.map((item, idx) => {
      let val: string | number = item.rawGoals;
      let lbl = "Goals";
      if (sortBy === "matches-desc") {
        val = item.rawMatches;
        lbl = "Matches";
      } else if (sortBy === "gpg-desc") {
        val = item.rawGpg.toFixed(2);
        lbl = "GPG";
      }
      return {
        ...item,
        rank: idx + 1,
        mainStatValue: val,
        mainStatLabel: lbl
      };
    });
  }, [rawData, sortBy]);

  // Quick Stats
  const topGpgPlayer = [...rawData].sort((a, b) => b.rawGpg - a.rawGpg)[0];
  const recordHolder = [...rawData].sort((a, b) => b.rawGoals - a.rawGoals)[0];

  return (
    <PageShell>
      <PageHeader 
        title="Top Scorers" 
        subtitle="The greatest goalscorers in history" 
        hideSeasonSelector 
        backTo="/records" 
      />

      {/* Compact Insights Strip */}
      <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground bg-card border border-border-subtle rounded-xl px-3 py-2.5">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Trophy className="w-3.5 h-3.5 text-primary" />
          <span>Record Holder: <span className="font-semibold text-foreground">{recordHolder?.playerName} ({recordHolder?.mainStatValue})</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Medal className="w-3.5 h-3.5 text-blue-500" />
          <span>Best GPG: <span className="font-semibold text-foreground">{topGpgPlayer?.playerName} ({topGpgPlayer?.rawGpg.toFixed(2)})</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 text-emerald-500" />
          <span>Most Active Era: <span className="font-semibold text-foreground">Historic (1954–2014)</span></span>
        </div>
      </div>

      {/* Sort Chips */}
      <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(["goals-desc", "gpg-desc", "matches-desc"] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => setSortBy(opt)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold whitespace-nowrap transition-colors ${
              sortBy === opt 
                ? "bg-foreground text-background" 
                : "bg-[var(--card)] border border-border-subtle text-muted-foreground hover:bg-hover hover:text-foreground"
            }`}
          >
            {opt === "goals-desc" ? "Goals" : opt === "gpg-desc" ? "GPG" : "Matches"}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="flex flex-col gap-3">
        {processedData.map(player => (
          <RecordCard key={player.id} entry={player} />
        ))}
      </div>
    </PageShell>
  );
}
