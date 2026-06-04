import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { PLAYER_DETAILS } from "@/lib/player-stats";
import { PLAYERS } from "@/lib/players";
import { Trophy, Medal, Clock } from "lucide-react";
import { RecordCard, RecordEntry, getCountryCode } from "@/components/records/RecordCard";

export const Route = createFileRoute("/records_/most-appearances")({
  component: MostAppearancesPage,
});

type SortOption = "matches-desc" | "tourneys-desc" | "minutes-desc";

function MostAppearancesPage() {
  const [sortBy, setSortBy] = useState<SortOption>("matches-desc");

  const rawData = useMemo(() => {
    const list: (RecordEntry & { rawMatches: number; rawTourneys: number; rawMinutes: number })[] = [];
    
    for (const [id, stats] of Object.entries(PLAYER_DETAILS)) {
      if (!stats.career.matchesPlayed || stats.career.matchesPlayed < 18) continue; // Only historical top appearances
      
      const playerInfo = PLAYERS.find(p => p.id === id);
      if (!playerInfo) continue;

      const matches = stats.career.matchesPlayed;
      const tourneys = stats.tournaments.length;
      const minutes = stats.career.minutesPlayed || matches * 90;
      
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
        mainStatValue: matches,
        mainStatLabel: "Matches",
        secondaryStats: [
          { label: "Tourneys", value: tourneys },
          { label: "Minutes", value: minutes }
        ],
        activeYears,
        profileSummary: stats.legacy.summary,
        rawMatches: matches,
        rawTourneys: tourneys,
        rawMinutes: minutes
      });
    }
    return list;
  }, []);

  const processedData = useMemo(() => {
    const result = [...rawData];

    result.sort((a, b) => {
      if (sortBy === "matches-desc") {
        if (b.rawMatches !== a.rawMatches) return b.rawMatches - a.rawMatches;
        return b.rawMinutes - a.rawMinutes; // Tie-breaker: more minutes
      }
      if (sortBy === "tourneys-desc") {
        if (b.rawTourneys !== a.rawTourneys) return b.rawTourneys - a.rawTourneys;
        return b.rawMatches - a.rawMatches;
      }
      if (sortBy === "minutes-desc") return b.rawMinutes - a.rawMinutes;
      return 0;
    });

    return result.map((item, idx) => {
      let val: string | number = item.rawMatches;
      let lbl = "Matches";
      if (sortBy === "tourneys-desc") {
        val = item.rawTourneys;
        lbl = "Tourneys";
      } else if (sortBy === "minutes-desc") {
        val = item.rawMinutes;
        lbl = "Minutes";
      }
      return {
        ...item,
        rank: idx + 1,
        mainStatValue: val,
        mainStatLabel: lbl
      };
    });
  }, [rawData, sortBy]);

  const topTourneysPlayer = [...rawData].sort((a, b) => b.rawTourneys - a.rawTourneys)[0];
  const recordHolder = [...rawData].sort((a, b) => b.rawMatches - a.rawMatches)[0];

  return (
    <PageShell>
      <PageHeader 
        title="Most Appearances" 
        subtitle="The most capped players in World Cup history" 
        hideSeasonSelector 
        backTo="/records" 
      />

      <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground bg-card border border-border-subtle rounded-xl px-3 py-2.5">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Trophy className="w-3.5 h-3.5 text-primary" />
          <span>Record Holder: <span className="font-semibold text-foreground">{recordHolder?.playerName} ({recordHolder?.rawMatches})</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Medal className="w-3.5 h-3.5 text-blue-500" />
          <span>Most Tourneys: <span className="font-semibold text-foreground">{topTourneysPlayer?.playerName} ({topTourneysPlayer?.rawTourneys})</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 text-emerald-500" />
          <span>Most Active Era: <span className="font-semibold text-foreground">Historic (1982–2022)</span></span>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(["matches-desc", "tourneys-desc", "minutes-desc"] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => setSortBy(opt)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold whitespace-nowrap transition-colors ${
              sortBy === opt 
                ? "bg-foreground text-background" 
                : "bg-[var(--card)] border border-border-subtle text-muted-foreground hover:bg-hover hover:text-foreground"
            }`}
          >
            {opt === "matches-desc" ? "Matches" : opt === "tourneys-desc" ? "Tourneys" : "Minutes"}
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
