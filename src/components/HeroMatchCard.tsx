import { Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { Flag } from "@/components/PageShell";
import type { ApiMatch } from "@/lib/football.functions";
import { formatKickoff } from "@/lib/match-display";

interface HeroMatchCardProps {
  match: ApiMatch | null;
  type: "live" | "upcoming" | "recent" | null;
}

export function HeroMatchCard({ match, type }: HeroMatchCardProps) {
  if (!match) {
    return (
      <div className="relative flex flex-col justify-center items-center h-[240px] w-full rounded-[24px] bg-[#111111] border border-border-subtle overflow-hidden p-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
        <div className="relative z-20 flex flex-col items-center">
          <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2">World Cup 2026</div>
          <div className="text-xl font-bold text-white">Match schedule coming soon</div>
        </div>
      </div>
    );
  }

  const isLive = type === "live";
  const isUpcoming = type === "upcoming" || match.status === "NS";
  
  // Localized date formatter
  const kickOffDate = new Date(match.utcDate);
  
  const timeFormatter = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
  
  const dateFormatter = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  useEffect(() => {
    if (match && type) {
      console.log(`[HeroMatchCard] Selected fixture data source: ${type.toUpperCase()} fixture (${match.homeTeam.name} vs ${match.awayTeam.name})`);
    }
  }, [match, type]);

  return (
    <Link 
      to="/match/$matchId" 
      params={{ matchId: String(match.id) }}
      className="group relative block overflow-hidden rounded-[24px] bg-[#111111] border border-border-subtle w-full transition-transform active:scale-[0.98]"
      style={{ minHeight: "220px", maxHeight: "250px" }}
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1c23] to-[#0d0e12] z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent z-0" />

      <div className="relative z-10 flex flex-col h-full justify-between p-5">
        
        {/* TOP ROW */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
              {match.competition.name}
            </span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span className="text-[11px] font-bold text-primary uppercase tracking-widest">
              {match.stage}
            </span>
          </div>
          <div className="flex gap-2">
            {isUpcoming && !isLive && (
              <div className="flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded text-[10px] font-bold text-blue-500 tracking-wider">
                UPCOMING
              </div>
            )}
            {isLive && (
              <div className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded text-[10px] font-bold text-red-500 tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                LIVE
              </div>
            )}
          </div>
        </div>

        {/* MIDDLE ROW (TEAMS & SCORE) */}
        <div className="flex items-center justify-between mt-auto mb-auto">
          {/* Home Team */}
          <div className="flex flex-col items-center gap-2 flex-1 w-0">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 shadow-lg bg-[#222]">
              <Flag code={match.homeTeam.tla} crest={match.homeTeam.crest} className="w-full h-full object-cover" />
            </div>
            <div className="text-center w-full px-1">
              <h3 className="text-sm font-bold text-white truncate w-full" title={match.homeTeam.name}>
                {match.homeTeam.shortName || match.homeTeam.name}
              </h3>
            </div>
          </div>

          {/* Score / VS */}
          <div className="flex flex-col items-center justify-center px-4 shrink-0">
            {isUpcoming ? (
              <div className="text-2xl font-black text-white/50 tracking-wider">VS</div>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-[40px] font-black text-white leading-none tracking-tighter">
                  {match.score.fullTime.home ?? 0}
                </span>
                <span className="text-lg font-bold text-white/30 mb-2">-</span>
                <span className="text-[40px] font-black text-white leading-none tracking-tighter">
                  {match.score.fullTime.away ?? 0}
                </span>
              </div>
            )}
          </div>

          {/* Away Team */}
          <div className="flex flex-col items-center gap-2 flex-1 w-0">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 shadow-lg bg-[#222]">
              <Flag code={match.awayTeam.tla} crest={match.awayTeam.crest} className="w-full h-full object-cover" />
            </div>
            <div className="text-center w-full px-1">
              <h3 className="text-sm font-bold text-white truncate w-full" title={match.awayTeam.name}>
                {match.awayTeam.shortName || match.awayTeam.name}
              </h3>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW (STATUS & TIME) */}
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
          <div className="text-[12px] font-bold text-white/90">
            {isLive ? (
              <span className="text-red-400">{match.status}</span>
            ) : isUpcoming ? (
              <span className="text-muted-foreground">Scheduled</span>
            ) : (
              <span className="text-muted-foreground">Full Time</span>
            )}
          </div>
          <div className="text-[11px] font-medium text-muted-foreground text-right">
            {dateFormatter.format(kickOffDate)} • {timeFormatter.format(kickOffDate)}
          </div>
        </div>

      </div>
    </Link>
  );
}
