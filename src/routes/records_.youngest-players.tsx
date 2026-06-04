import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { UserMinus, Calendar } from "lucide-react";
import { getCountryCode } from "@/components/records/RecordCard";

export const Route = createFileRoute("/records_/youngest-players")({
  component: YoungestPlayersPage,
});

const YOUNGEST_PLAYERS_DATA = [
  { player: "Norman Whiteside", country: "Northern Ireland", year: 1982, ageYears: 17, ageDays: 41, context: "Broke Pelé's record when he started against Yugoslavia." },
  { player: "Samuel Eto'o", country: "Cameroon", year: 1998, ageYears: 17, ageDays: 98, context: "Made his debut as a substitute against Italy." },
  { player: "Femi Opabunmi", country: "Nigeria", year: 2002, ageYears: 17, ageDays: 100, context: "Started in Nigeria's final group game against England." },
  { player: "Salomon Olembé", country: "Cameroon", year: 1998, ageYears: 17, ageDays: 184, context: "Appeared as a substitute against Austria." },
  { player: "Pelé", country: "Brazil", year: 1958, ageYears: 17, ageDays: 234, context: "The youngest player to ever play in and win a World Cup Final." }
];

type SortOption = "age-asc" | "year-desc" | "year-asc";

function YoungestPlayersPage() {
  const [sortBy, setSortBy] = useState<SortOption>("age-asc");

  const processedData = useMemo(() => {
    const list = [...YOUNGEST_PLAYERS_DATA];

    list.sort((a, b) => {
      const aTotalDays = a.ageYears * 365 + a.ageDays;
      const bTotalDays = b.ageYears * 365 + b.ageDays;

      if (sortBy === "age-asc") return aTotalDays - bTotalDays;
      if (sortBy === "year-desc") {
        if (a.year === b.year) return aTotalDays - bTotalDays;
        return b.year - a.year;
      }
      if (sortBy === "year-asc") {
        if (a.year === b.year) return aTotalDays - bTotalDays;
        return a.year - b.year;
      }
      return 0;
    });

    return list;
  }, [sortBy]);

  return (
    <PageShell>
      <PageHeader 
        title="Youngest Players" 
        subtitle="Teenage prodigies who took the World Cup by storm" 
        hideSeasonSelector 
        backTo="/records" 
      />

      <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground bg-card border border-border-subtle rounded-xl px-3 py-2.5">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <UserMinus className="w-3.5 h-3.5 text-primary" />
          <span>All-Time Record: <span className="font-semibold text-foreground">Norman Whiteside (17y 41d)</span></span>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(["age-asc", "year-desc", "year-asc"] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => setSortBy(opt)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold whitespace-nowrap transition-colors ${
              sortBy === opt 
                ? "bg-foreground text-background" 
                : "bg-[var(--card)] border border-border-subtle text-muted-foreground hover:bg-hover hover:text-foreground"
            }`}
          >
            {opt === "age-asc" ? "Age" : opt === "year-desc" ? "Newest" : "Oldest"}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {processedData.map((record, idx) => {
          const code = getCountryCode(record.country);
          
          return (
            <div key={`${record.player}-${record.year}`} className="relative rounded-2xl bg-[var(--card)] border border-border-subtle overflow-hidden flex flex-col p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-foreground/5 text-foreground font-black text-sm shrink-0">
                  {sortBy === "age-asc" ? `#${idx + 1}` : record.year}
                </div>
                
                <div className="flex-1 min-w-0 pt-0.5">
                  <h2 className="text-base font-bold text-foreground leading-tight truncate">{record.player}</h2>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Flag code={code} className="!h-3.5 !w-5 !rounded-[2px] object-cover ring-1 ring-border-subtle shrink-0" />
                    <span className="text-xs font-medium text-muted-foreground truncate">{record.country}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-2xl font-black text-primary leading-none">{record.ageYears}y</div>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-0.5">{record.ageDays} days</div>
                </div>
              </div>

              <div className="mt-auto pt-3 border-t border-border-subtle">
                <p className="text-xs text-foreground/90 leading-snug font-medium flex items-start gap-2">
                  <Calendar className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                  {record.context}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
