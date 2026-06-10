import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Flag } from "@/components/PageShell";
import type { ApiMatch } from "@/lib/football.functions";
import { formatKickoff } from "@/lib/match-display";

interface HeroMatchCardProps {
  match: ApiMatch | null;
  type: "live" | "upcoming" | "recent" | null;
  isLoading?: boolean;
}

export function HeroMatchCard({ match, type, isLoading }: HeroMatchCardProps) {
  const [countdown, setCountdown] = useState<string>("");

  const isLive = type === "live";
  const isUpcoming = type === "upcoming" || match?.status === "NS";

  useEffect(() => {
    if (!isUpcoming || isLive || !match?.utcDate) return;
    
    const targetDate = new Date(match.utcDate);
    const updateCountdown = () => {
      const now = new Date();
      const diffMs = targetDate.getTime() - now.getTime();
      
      if (diffMs <= 0) {
        setCountdown("Kicks off soon");
        return;
      }
      
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      
      if (hours > 24) {
        const days = Math.floor(hours / 24);
        setCountdown(`Kicks off in ${days}d ${hours % 24}h`);
      } else {
        setCountdown(`Kicks off in ${hours}h ${mins}m`);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000);
    return () => clearInterval(interval);
  }, [isUpcoming, isLive, match?.utcDate]);

  if (isLoading || !match) {
    return (
      <div className="animate-pulse bg-[var(--card)] border border-border-subtle rounded-3xl p-6 w-full h-48 flex flex-col justify-between items-center">
        <div className="h-4 bg-muted rounded w-1/3 mb-4"></div>
        <div className="w-full flex justify-between items-center px-4">
          <div className="h-16 w-16 bg-muted rounded-full"></div>
          <div className="h-8 bg-muted rounded w-1/5"></div>
          <div className="h-16 w-16 bg-muted rounded-full"></div>
        </div>
      </div>
    );
  }

  // Localized date formatter
  const kickOffDate = new Date(match.utcDate);
  
  const timeFormatter = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC"
  });
  
  const dateFormatter = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC"
  });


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
              {match.competition?.name || "FIFA World Cup"}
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
          </div>
        </div>

        {/* MIDDLE ROW (TEAMS & SCORE) */}
        <div className="flex items-center justify-between mt-auto mb-auto">
          {/* Home Team */}
          <div className="flex flex-col items-center gap-2 flex-1 w-0">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 shadow-lg bg-[#222]">
              <Flag code={match.homeTeam?.tla || ""} crest={match.homeTeam?.crest || ""} className="w-full h-full object-cover" />
            </div>
            <div className="text-center w-full px-1">
              <h3 className="text-sm font-bold text-white truncate w-full" title={match.homeTeam?.name || "TBD"}>
                {match.homeTeam?.shortName || match.homeTeam?.name || "TBD"}
              </h3>
            </div>
          </div>

          {/* Center VS & Score */}
          <div className="flex flex-col items-center justify-center shrink-0 min-w-[100px] px-2 relative z-10">
            {isLive ? (
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-3">
                  <span className={`font-black text-white leading-none tracking-tighter ${isLive ? 'text-[56px] drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]' : 'text-[40px]'}`}>
                    {match.score?.fullTime?.home ?? 0}
                  </span>
                  <span className="text-lg font-bold text-white/30 mb-2">-</span>
                  <span className={`font-black text-white leading-none tracking-tighter ${isLive ? 'text-[56px] drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]' : 'text-[40px]'}`}>
                    {match.score?.fullTime?.away ?? 0}
                  </span>
                </div>
                {isLive && (
                  <div className="animate-pulse flex items-center justify-center gap-1.5 bg-red-500/20 backdrop-blur-md px-3 py-1 rounded-full border border-red-500/30">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></div>
                    <span className="text-[11px] font-bold text-red-400">{match.status}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="text-xl font-black text-white/50 tracking-widest bg-black/20 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/5">VS</div>
                {isUpcoming && countdown && (
                  <div className="text-[10px] font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full whitespace-nowrap">
                    {countdown}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Away Team */}
          <div className="flex flex-col items-center gap-2 flex-1 w-0">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 shadow-lg bg-[#222]">
              <Flag code={match.awayTeam?.tla || ""} crest={match.awayTeam?.crest || ""} className="w-full h-full object-cover" />
            </div>
            <div className="text-center w-full px-1">
              <h3 className="text-sm font-bold text-white truncate w-full" title={match.awayTeam?.name || "TBD"}>
                {match.awayTeam?.shortName || match.awayTeam?.name || "TBD"}
              </h3>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW (STATUS & TIME) */}
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
          <div className="text-[12px] font-bold text-white/90">
            {isLive ? (
              <span className="text-red-400">In Progress</span>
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
