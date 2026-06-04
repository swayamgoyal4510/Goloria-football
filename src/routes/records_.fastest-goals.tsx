import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { Zap, Clock, Shield } from "lucide-react";
import { getCountryCode } from "@/components/records/RecordCard";

export const Route = createFileRoute("/records_/fastest-goals")({
  component: FastestGoalsPage,
});

const FASTEST_GOALS_DATA = [
  { player: "Hakan Şükür", country: "Turkey", opponent: "South Korea", year: 2002, timeSeconds: 11, stage: "Third Place Playoff", context: "The fastest goal in World Cup history, scored straight from the opening kickoff sequence." },
  { player: "Václav Mašek", country: "Czechoslovakia", opponent: "Mexico", year: 1962, timeSeconds: 16, stage: "Group Stage", context: "Held the record for 40 years before being broken in 2002." },
  { player: "Ernst Lehner", country: "Germany", opponent: "Austria", year: 1934, timeSeconds: 25, stage: "Third Place Playoff", context: "The fastest goal of the pre-war era." },
  { player: "Bryan Robson", country: "England", opponent: "France", year: 1982, timeSeconds: 27, stage: "Group Stage", context: "Scored a stunning volley in the opening minute against a strong French side." },
  { player: "Clint Dempsey", country: "United States", opponent: "Ghana", year: 2014, timeSeconds: 29, stage: "Group Stage", context: "A brilliant individual effort that shocked Ghana immediately after kickoff." }
];

type SortOption = "time-asc" | "year-desc" | "year-asc";

function FastestGoalsPage() {
  const [sortBy, setSortBy] = useState<SortOption>("time-asc");

  const processedData = useMemo(() => {
    const list = [...FASTEST_GOALS_DATA];

    list.sort((a, b) => {
      if (sortBy === "time-asc") return a.timeSeconds - b.timeSeconds;
      if (sortBy === "year-desc") {
        if (a.year === b.year) return a.timeSeconds - b.timeSeconds;
        return b.year - a.year;
      }
      if (sortBy === "year-asc") {
        if (a.year === b.year) return a.timeSeconds - b.timeSeconds;
        return a.year - b.year;
      }
      return 0;
    });

    return list;
  }, [sortBy]);

  return (
    <PageShell>
      <PageHeader 
        title="Fastest Goals" 
        subtitle="Lightning-fast strikes that stunned the global stage" 
        hideSeasonSelector 
        backTo="/records" 
      />

      <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground bg-card border border-border-subtle rounded-xl px-3 py-2.5">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Zap className="w-3.5 h-3.5 text-primary" />
          <span>All-Time Record: <span className="font-semibold text-foreground">Hakan Şükür (11s)</span></span>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(["time-asc", "year-desc", "year-asc"] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => setSortBy(opt)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold whitespace-nowrap transition-colors ${
              sortBy === opt 
                ? "bg-foreground text-background" 
                : "bg-[var(--card)] border border-border-subtle text-muted-foreground hover:bg-hover hover:text-foreground"
            }`}
          >
            {opt === "time-asc" ? "Time" : opt === "year-desc" ? "Newest" : "Oldest"}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {processedData.map((goal, idx) => {
          const playerCode = getCountryCode(goal.country);
          const oppCode = getCountryCode(goal.opponent);
          
          return (
            <div key={`${goal.player}-${goal.year}`} className="relative rounded-2xl bg-[var(--card)] border border-border-subtle overflow-hidden flex flex-col p-4">
              <div className="flex items-start gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-foreground/5 text-foreground font-black text-sm shrink-0">
                  {sortBy === "time-asc" ? `#${idx + 1}` : goal.year}
                </div>
                
                <div className="flex-1 min-w-0 pt-0.5">
                  <h2 className="text-base font-bold text-foreground leading-tight truncate">{goal.player}</h2>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Flag code={playerCode} className="!h-3.5 !w-5 !rounded-[2px] object-cover ring-1 ring-border-subtle shrink-0" />
                    <span className="text-xs font-medium text-muted-foreground truncate">{goal.country}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-2xl font-black text-primary leading-none">{goal.timeSeconds}s</div>
                </div>
              </div>

              <div className="flex gap-2 mb-3">
                <div className="flex-1 rounded-lg bg-[var(--card-2)] p-2 flex items-center gap-2 border border-border-subtle">
                  <Shield className="w-4 h-4 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[9px] font-bold text-muted-foreground uppercase">Opponent</div>
                    <div className="text-xs font-bold text-foreground truncate flex items-center gap-1.5 mt-0.5">
                      <Flag code={oppCode} className="!h-3 !w-4 !rounded-[2px] shrink-0" />
                      {goal.opponent}
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 rounded-lg bg-[var(--card-2)] p-2 flex items-center gap-2 border border-border-subtle">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[9px] font-bold text-muted-foreground uppercase">Stage</div>
                    <div className="text-xs font-bold text-foreground truncate mt-0.5">
                      {goal.stage}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-3 border-t border-border-subtle">
                <p className="text-xs text-foreground/90 leading-snug font-medium">
                  {goal.context}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
