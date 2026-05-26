import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Star, Clock, Trophy } from "lucide-react";
import { PageShell, PageHeader, Flag, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import { getUpcomingMatches, type ApiMatch } from "@/lib/football.functions";

export const Route = createFileRoute("/matches")({ component: MatchesPage });

const competitions = [
  { code: "CL", label: "Champions League" },
  { code: "PL", label: "Premier League" },
  { code: "PD", label: "La Liga" },
  { code: "SA", label: "Serie A" },
  { code: "BL1", label: "Bundesliga" },
  { code: "FL1", label: "Ligue 1" },
] as const;

function useCountdown(target: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, new Date(target).getTime() - now);
  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor((diff % 86_400_000) / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  return { d, h, m };
}

function MatchesPage() {
  const [comp, setComp] = useState<(typeof competitions)[number]["code"]>("CL");
  const fn = useServerFn(getUpcomingMatches);
  const q = useQuery({
    queryKey: ["matches", comp],
    queryFn: () => fn({ data: { competition: comp, limit: 20 } }),
    staleTime: 5 * 60_000,
  });
  const active = useMemo(() => competitions.find((c) => c.code === comp)!, [comp]);

  return (
    <PageShell>
      <PageHeader title="Matches" subtitle={active.label + " · upcoming fixtures"} />

      <div className="no-scrollbar mb-5 -mx-1 flex gap-2 overflow-x-auto px-1">
        {competitions.map((c) => {
          const isActive = c.code === comp;
          return (
            <button
              key={c.code}
              onClick={() => setComp(c.code)}
              className={
                "shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors " +
                (isActive
                  ? "bg-[var(--gold)] text-[var(--primary-foreground)]"
                  : "bg-[var(--card-2)] text-muted-foreground")
              }
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <h2 className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground">
        UPCOMING FIXTURES
      </h2>

      {q.isLoading && <LoadingBlock label="Loading fixtures…" />}
      {q.error && <ErrorBlock message={(q.error as Error).message} />}

      <div className="space-y-4">
        {q.data?.matches.map((m) => <MatchCard key={m.id} m={m} />)}
        {q.data && q.data.matches.length === 0 && (
          <div className="glass-card rounded-2xl p-5 text-sm text-muted-foreground">
            No upcoming fixtures scheduled.
          </div>
        )}
      </div>
    </PageShell>
  );
}

function MatchCard({ m }: { m: ApiMatch }) {
  const c = useCountdown(m.utcDate);
  const date = new Date(m.utcDate).toLocaleString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <article className="glass-card rounded-2xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="rounded-md bg-black/30 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground">
          <Trophy className="mr-1 inline h-3 w-3 text-[var(--gold)]" />
          {m.stage.replaceAll("_", " ")}
          {m.matchday ? ` · MD ${m.matchday}` : ""}
          {m.group ? ` · ${m.group.replaceAll("_", " ")}` : ""}
        </div>
        <Star className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="grid grid-cols-3 items-center">
        <div className="flex flex-col items-center gap-2">
          <Flag code={m.homeTeam.tla} crest={m.homeTeam.crest} className="!h-12 !w-12" />
          <span className="text-center text-xs font-bold leading-tight">
            {m.homeTeam.shortName}
          </span>
        </div>
        <div className="text-center">
          <div className="text-xs font-bold text-muted-foreground">VS</div>
          <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-semibold text-[var(--gold)]">
            <Clock className="h-3 w-3" />
            {c.d > 0 ? `${c.d}d ` : ""}
            {c.h}h {c.m}m
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Flag code={m.awayTeam.tla} crest={m.awayTeam.crest} className="!h-12 !w-12" />
          <span className="text-center text-xs font-bold leading-tight">
            {m.awayTeam.shortName}
          </span>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/5 pt-3 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {date}
        </span>
        <span className="truncate">{m.competition.name}</span>
      </div>
    </article>
  );
}
