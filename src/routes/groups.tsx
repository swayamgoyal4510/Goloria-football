import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { PageShell, PageHeader, Flag, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import { getStandings, getMatches } from "@/lib/football.functions";
import { formatGroup, ALL_MATCH_STATUSES } from "@/lib/wc.constants";
import { WC_2026_GROUPS } from "@/data/wc2026-groups";

export const Route = createFileRoute("/groups")({ component: GroupsPage });

const timeFormatter = new Intl.DateTimeFormat(typeof navigator !== 'undefined' ? navigator.language : 'en-US', {
  hour: "numeric",
  minute: "2-digit",
});

const dateFormatter = new Intl.DateTimeFormat(typeof navigator !== 'undefined' ? navigator.language : 'en-US', {
  weekday: "short",
  month: "short",
  day: "numeric",
});

function GroupsPage() {
  const seasonId = "wc-2026";
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  const standingsFn = useServerFn(getStandings);
  const matchesFn = useServerFn(getMatches);

  const standingsQuery = useQuery({
    queryKey: ["wc", "standings", seasonId],
    queryFn: () => standingsFn({ data: { seasonId } }),
    staleTime: 10 * 60_000,
  });

  const matchesQuery = useQuery({
    queryKey: ["wc", "matches", seasonId, "all"],
    queryFn: () => matchesFn({ data: { seasonId, status: ALL_MATCH_STATUSES, limit: 200 } }),
    staleTime: 5 * 60_000,
  });

  const groups = standingsQuery.data?.groups ?? [];

  useEffect(() => {
    if (groups.length > 0 && !activeGroup) {
      setActiveGroup(groups[0].group);
    }
  }, [groups, activeGroup]);

  const currentGroupData = useMemo(
    () => groups.find((g) => g.group === activeGroup) ?? groups[0],
    [groups, activeGroup]
  );

  const groupFixtures = useMemo(() => {
    if (!matchesQuery.data?.matches) return [];
    if (!currentGroupData) return [];
    return matchesQuery.data.matches.filter(m => m.group === currentGroupData.group);
  }, [matchesQuery.data, currentGroupData]);

  const formatTime = (utcStr: string) => {
    try {
      return timeFormatter.format(new Date(utcStr));
    } catch {
      return "TBD";
    }
  };

  const formatDate = (utcStr: string) => {
    try {
      return dateFormatter.format(new Date(utcStr));
    } catch {
      return "TBD";
    }
  };

  return (
    <PageShell>
      <PageHeader
        title="Groups"
        hideSeasonSelector
        showBackButton
        fallbackRoute="/explore"
      />

      {standingsQuery.isLoading && <LoadingBlock label="Loading groups…" />}
      {standingsQuery.error && <ErrorBlock message={(standingsQuery.error as Error).message} />}

      {/* 2026 Official Groups (No Standings Yet) */}
      {!standingsQuery.isLoading && !standingsQuery.error && groups.length === 0 && (
        <div className="mt-4 flex flex-col gap-5">
          {WC_2026_GROUPS.map((group) => (
            <div key={group.id} className="bg-[var(--card)] border border-border-subtle rounded-[24px] overflow-hidden shadow-sm">
              <div className="bg-black/20 px-5 py-3.5 border-b border-border-subtle flex items-center justify-between">
                <h2 className="text-[14px] font-black tracking-widest uppercase text-muted-foreground">Group {group.id}</h2>
              </div>
              <div className="p-3 flex flex-col gap-1 sm:grid sm:grid-cols-2 sm:gap-2">
                {group.teams.map((team) => (
                  <div key={team.id} className="flex items-center gap-4 px-3 py-2.5 rounded-2xl hover:bg-hover transition-colors group cursor-default">
                    <Flag code={team.id} className="!w-10 !h-10 shadow-sm transition-transform group-hover:scale-105" />
                    <div className="flex flex-col flex-1 justify-center">
                      <span className="font-bold text-foreground text-[15px] leading-snug">{team.name}</span>
                      <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest">{team.id}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {groups.length > 0 && (
        <>
          {/* Scrollable Tabs */}
          <div className="no-scrollbar mb-6 -mx-1 flex gap-2 overflow-x-auto px-1 pt-1">
            {groups.map((g) => {
              const isActive = g.group === (activeGroup ?? groups[0]?.group);
              return (
                <button
                  key={g.group}
                  onClick={() => setActiveGroup(g.group)}
                  className={
                    "shrink-0 rounded-full px-5 py-2 text-sm font-bold transition-all " +
                    (isActive
                      ? "bg-foreground text-background shadow-md scale-105"
                      : "bg-[var(--card)] text-muted-foreground border border-border-subtle hover:bg-hover")
                  }
                >
                  {formatGroup(g.group)}
                </button>
              );
            })}
          </div>

          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-black text-foreground">
              {currentGroupData ? formatGroup(currentGroupData.group) : "Standings"}
            </h2>
          </div>

          {/* Group Table */}
          <div className="bg-[var(--card)] border border-border-subtle rounded-3xl overflow-hidden mb-8">
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b border-border-subtle bg-black/20 text-muted-foreground">
                    <th className="py-3 px-4 font-semibold text-center w-8">#</th>
                    <th className="py-3 px-2 font-semibold">Nation</th>
                    <th className="py-3 px-2 font-semibold text-center w-8">P</th>
                    <th className="py-3 px-2 font-semibold text-center w-8">W</th>
                    <th className="py-3 px-2 font-semibold text-center w-8">D</th>
                    <th className="py-3 px-2 font-semibold text-center w-8">L</th>
                    <th className="py-3 px-2 font-semibold text-center w-8">GF</th>
                    <th className="py-3 px-2 font-semibold text-center w-8">GA</th>
                    <th className="py-3 px-2 font-semibold text-center w-8">GD</th>
                    <th className="py-3 px-4 font-black text-center w-10 text-foreground">PTS</th>
                  </tr>
                </thead>
                <tbody>
                  {currentGroupData?.table.map((row) => {
                    const isQualified = row.position <= 2;
                    return (
                      <tr 
                        key={row.team.id} 
                        className={`border-b border-border-subtle last:border-0 transition-colors hover:bg-hover ${
                          isQualified ? "bg-gold/5" : ""
                        }`}
                      >
                        <td className="py-3 px-4 text-center">
                          <span className={`flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-bold mx-auto ${
                            isQualified ? "bg-gold text-black" : "text-muted-foreground"
                          }`}>
                            {row.position}
                          </span>
                        </td>
                        <td className="py-3 px-2">
                          <div className="flex items-center gap-2">
                            <Flag code={row.team.tla} className="!w-6 !h-6" />
                            <span className="font-bold text-foreground truncate max-w-[100px] sm:max-w-[150px]">
                              {row.team.shortName}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-2 text-center text-muted-foreground">{row.playedGames}</td>
                        <td className="py-3 px-2 text-center text-muted-foreground">{row.won}</td>
                        <td className="py-3 px-2 text-center text-muted-foreground">{row.draw}</td>
                        <td className="py-3 px-2 text-center text-muted-foreground">{row.lost}</td>
                        <td className="py-3 px-2 text-center text-muted-foreground">{row.goalsFor}</td>
                        <td className="py-3 px-2 text-center text-muted-foreground">{row.goalsAgainst}</td>
                        <td className="py-3 px-2 text-center font-medium text-foreground">{row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}</td>
                        <td className="py-3 px-4 text-center font-black text-foreground">{row.points}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Fixtures */}
          <div className="mb-4">
            <h2 className="text-xl font-black text-foreground mb-4">
              Fixtures
            </h2>
            {matchesQuery.isLoading && <LoadingBlock label="Loading fixtures…" />}
            {!matchesQuery.isLoading && groupFixtures.length === 0 && (
              <div className="glass-card rounded-2xl p-5 text-sm text-center text-muted-foreground">
                No fixtures scheduled yet.
              </div>
            )}
            <div className="flex flex-col gap-3">
              {groupFixtures.map((match) => (
                <div key={match.id} className="bg-[var(--card)] border border-border-subtle rounded-2xl p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                      <span>{formatDate(match.utcDate)}</span>
                      <span>•</span>
                      <span className="text-foreground/80">{formatTime(match.utcDate)}</span>
                    </div>
                    <div className={`text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider ${
                      match.status.match(/LIVE|1H|2H|HT|ET|PT/i) ? "bg-red-500 text-white animate-pulse" :
                      match.status.match(/FT|AET|PEN/i) ? "bg-muted text-muted-foreground" :
                      "bg-gold/20 text-gold"
                    }`}>
                      {match.status.match(/LIVE|1H|2H|HT|ET|PT/i) ? "LIVE" : match.status}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <Flag code={match.homeTeam.tla} className="!w-8 !h-8" />
                      <span className="font-bold text-[15px]">{match.homeTeam.name}</span>
                    </div>
                    
                    <div className="px-4 font-black text-lg text-muted-foreground/50 whitespace-nowrap">
                      {match.score.fullTime.home !== null ? `${match.score.fullTime.home} - ${match.score.fullTime.away}` : "vs"}
                    </div>

                    <div className="flex items-center gap-3 flex-1 justify-end">
                      <span className="font-bold text-[15px] text-right">{match.awayTeam.name}</span>
                      <Flag code={match.awayTeam.tla} className="!w-8 !h-8" />
                    </div>
                  </div>

                  {match.venue && (
                    <div className="text-[11px] text-muted-foreground text-center mt-1 border-t border-border-subtle pt-2">
                      {match.venue}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </PageShell>
  );
}
