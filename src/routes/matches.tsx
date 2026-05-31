import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { memo, useState } from "react";
import { Clock, Trophy } from "lucide-react";
import { PageShell, PageHeader, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import {
  getLiveMatches,
  getUpcomingMatches,
  getRecentMatches,
  type ApiMatch,
} from "@/lib/football.functions";
import { formatKickoff, MatchMetaLine, MatchTeamsRow } from "@/lib/match-display";
import { LIVE_MODE } from "@/lib/feature-flags";

export const Route = createFileRoute("/matches")({ component: MatchesPage });

type MatchTab = "live" | "upcoming" | "results";

const tabs: { id: MatchTab; label: string }[] = [
  { id: "live", label: "Live" },
  { id: "upcoming", label: "Fixtures" },
  { id: "results", label: "Results" },
];

function MatchesPage() {
  const search = useSearch({ strict: false });
  const seasonId = (search as any).season || "wc-2022";
  const [tab, setTab] = useState<MatchTab>(LIVE_MODE ? "live" : "upcoming");

  const liveFn = useServerFn(getLiveMatches);
  const upcomingFn = useServerFn(getUpcomingMatches);
  const recentFn = useServerFn(getRecentMatches);

  const liveQ = useQuery({
    queryKey: ["wc", "live", seasonId],
    queryFn: () => liveFn({ data: { limit: 20, seasonId } }),
    staleTime: 60_000,
    enabled: tab === "live" && LIVE_MODE,
    refetchInterval: LIVE_MODE ? 60_000 : false,
  });

  const upcomingQ = useQuery({
    queryKey: ["wc", "upcoming", seasonId],
    queryFn: () => upcomingFn({ data: { limit: 25, seasonId } }),
    staleTime: 5 * 60_000,
    enabled: tab === "upcoming",
  });

  const recentQ = useQuery({
    queryKey: ["wc", "results", seasonId],
    queryFn: () => recentFn({ data: { limit: 20, seasonId } }),
    staleTime: 5 * 60_000,
    enabled: tab === "results",
  });

  const q = tab === "live" ? liveQ : tab === "upcoming" ? upcomingQ : recentQ;
  const matches = q.data?.matches ?? [];

  return (
    <PageShell>
      <PageHeader title="Matches" subtitle="World Cup Matches" />

      <div className="no-scrollbar mb-5 -mx-1 flex gap-2 overflow-x-auto px-1">
        {tabs.map((t) => {
          const isActive = t.id === tab;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={
                "shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors " +
                (isActive
                  ? "bg-[var(--gold)] text-[var(--primary-foreground)]"
                  : "bg-[var(--card-2)] text-muted-foreground")
              }
            >
              {t.label}
              {t.id === "live" && (liveQ.data?.matches.length ?? 0) > 0 && (
                <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-red-400" />
              )}
            </button>
          );
        })}
      </div>

      <h2 className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground">
        {tab === "live" ? "LIVE MATCHES" : tab === "upcoming" ? "UPCOMING FIXTURES" : "RECENT RESULTS"}
      </h2>

      {q.isLoading && <LoadingBlock label="Loading matches…" />}
      {tab === "live" && !LIVE_MODE && (
  <div className="glass-card rounded-2xl p-5 text-sm text-muted-foreground">
    Live scores are coming soon. Check back during match days.
  </div>
)}
      {q.error && <ErrorBlock message={(q.error as Error).message} />}

      <div className="space-y-4">
        {matches.map((m) => (
          <MatchCard key={m.id} m={m} />
        ))}
        {q.data && matches.length === 0 && (
          <div className="glass-card rounded-2xl p-5 text-sm text-muted-foreground">
            {tab === "live"
              ? "No matches in play right now."
              : tab === "upcoming"
                ? "No upcoming World Cup fixtures scheduled yet."
                : "No finished matches yet."}
          </div>
        )}
      </div>
    </PageShell>
  );
}

const MatchCard = memo(function MatchCard({ m }: { m: ApiMatch }) {
  return (
    <article className="glass-card rounded-2xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="rounded-md bg-black/30 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground">
          <Trophy className="mr-1 inline h-3 w-3 text-[var(--gold)]" />
          <MatchMetaLine m={m} />
        </div>
      </div>
      <MatchTeamsRow m={m} />
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/5 pt-3 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {formatKickoff(m.utcDate)}
        </span>
        <span className="truncate">{m.competition.name}</span>
      </div>
    </article>
  );
});
