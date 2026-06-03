import { Flag } from "@/components/PageShell";
import { NATIONAL_TEAMS } from "@/lib/teams";

export interface RecordEntry {
  id: string;
  rank: number;
  playerName: string;
  country: string;
  countryCode: string;
  initials: string;
  image: string | null;
  mainStatValue: number | string;
  mainStatLabel: string;
  secondaryStats: { label: string; value: string | number }[];
  activeYears: string;
  profileSummary: string;
}

export function getCountryCode(countryName: string) {
  if (countryName === "West Germany") return "GER";
  if (countryName === "Soviet Union") return "RUS";
  return NATIONAL_TEAMS.find(t => t.name === countryName)?.code || "UNK";
}

export function RecordCard({ entry }: { entry: RecordEntry }) {
  return (
    <div className="relative rounded-2xl bg-[var(--card)] border border-border-subtle overflow-hidden flex flex-col">
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -z-10" />
      <div className="p-4 flex-1 flex flex-col">
        {/* Header: Rank + Avatar + Name + Main Stat */}
        <div className="flex items-start gap-3 mb-4">
          <div className="flex items-center justify-center w-8 h-8 rounded bg-foreground/10 text-foreground font-black text-sm shrink-0">
            #{entry.rank}
          </div>
          
          <div className="flex-1 min-w-0">
            <h2 className="text-base font-bold text-foreground leading-tight truncate">{entry.playerName}</h2>
            {entry.country && (
              <div className="flex items-center gap-1.5 mt-1">
                <Flag code={entry.countryCode} className="!h-3.5 !w-5 !rounded-[2px] object-cover ring-1 ring-border-subtle shrink-0" />
                <span className="text-xs font-medium text-muted-foreground truncate">{entry.country}</span>
              </div>
            )}
          </div>
          
          <div className="text-right shrink-0">
            <div className="text-2xl font-black text-foreground leading-none">{entry.mainStatValue}</div>
            <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">{entry.mainStatLabel}</div>
          </div>
        </div>
        
        {/* Secondary Stats Row */}
        {entry.secondaryStats.length > 0 && (
          <div className="flex gap-2 mb-4">
            {entry.secondaryStats.map((stat, i) => (
              <div key={i} className="flex-1 rounded-lg bg-[var(--card-2)] p-2 text-center border border-border-subtle flex flex-col justify-center">
                <div className="text-xs font-bold text-foreground">{stat.value}</div>
                <div className="text-[9px] font-medium text-muted-foreground uppercase mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Footer: Summary + Active Years */}
        <div className="mt-auto pt-3 border-t border-border-subtle">
          <p className="text-xs text-foreground/90 leading-snug font-medium line-clamp-2 mb-2">
            {entry.profileSummary}
          </p>
          {entry.activeYears && (
            <div className="flex flex-wrap gap-1">
              {entry.activeYears.split(', ').map(year => (
                <span key={year} className="inline-flex items-center px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[9px] font-bold">
                  {year}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
