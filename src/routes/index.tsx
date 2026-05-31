import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { Clock, MapPin, ChevronRight, TrendingUp, Trophy, Radio } from "lucide-react";
import { PageShell, Flag, LoadingBlock, ErrorBlock, SeasonSelector } from "@/components/PageShell";
import {
  getLiveMatches,
  getUpcomingMatches,
  getScorers,
  type ApiMatch,
} from "@/lib/football.functions";
import { formatKickoff, MatchMetaLine, MatchTeamsRow } from "@/lib/match-display";
import { LIVE_MODE } from "@/lib/feature-flags";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const search = useSearch({ strict: false });
  const seasonId = (search as any).season || "wc-2022";

  const liveFn = useServerFn(getLiveMatches);
  const upcomingFn = useServerFn(getUpcomingMatches);
  const scorersFn = useServerFn(getScorers);

  const liveQ = useQuery({
    queryKey: ["wc", "live", seasonId],
    queryFn: () => liveFn({ data: { limit: 20, seasonId } }),
    staleTime: 60_000,
    refetchInterval: LIVE_MODE ? 60_000 : false,
    enabled: LIVE_MODE,
  });

  const matchesQ = useQuery({
    queryKey: ["wc", "upcoming", seasonId],
    queryFn: () => upcomingFn({ data: { limit: 25, seasonId } }),
    staleTime: 5 * 60_000,
  });

  const scorersQ = useQuery({
    queryKey: ["wc", "scorers", seasonId],
    queryFn: () => scorersFn({ data: { limit: 10, seasonId } }),
    staleTime: 10 * 60_000,
  });

  const live = liveQ.data?.matches ?? [];
  const featured: ApiMatch | undefined = live[0] ?? matchesQ.data?.matches[0];
  const upcoming = matchesQ.data?.matches.slice(featured && !live[0] ? 1 : 0, 4) ?? [];
  return (
    <PageShell>
      <div className="mb-6 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-1 block h-9 w-1 rounded-full bg-[var(--gold)]" />
          <div>
            <h1 className="text-[28px] leading-tight font-bold">World Cup</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Live scores · Groups · Knockout
            </p>
          </div>
        </div>
        <SeasonSelector />
      </div>

      {live.length > 0 && (
        <>
          <SectionTitle icon={<Radio className="h-4 w-4 text-red-400" />}>Live Now</SectionTitle>
          <div className="mb-7 space-y-3">
            {liveQ.isLoading && <LoadingBlock label="Checking live matches…" />}
            {live.map((m) => (
              <Link
                key={m.id}
                to="/matches"
                preload="intent"
                className="glass-card-soft flex flex-col gap-3 rounded-2xl px-4 py-4"
              >
                <MatchTeamsRow m={m} />
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{formatKickoff(m.utcDate)}</span>
                  <MatchMetaLine m={m} />
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      <SectionTitle icon={<Trophy className="h-4 w-4 text-[var(--gold)]" />}>
        {live.length > 0 ? "Next Up" : "Featured Match"}
      </SectionTitle>
      <section className="mb-7">
        {matchesQ.isLoading && liveQ.isLoading && (
          <LoadingBlock label="Loading fixtures…" />
        )}
        {matchesQ.error && <ErrorBlock message={(matchesQ.error as Error).message} />}
        {featured && (
          <article className="glass-card rounded-2xl p-5">
            <div className="mb-5 flex items-center gap-2">
              <span className="rounded-full bg-[var(--gold)] px-3 py-1 text-[11px] font-bold tracking-wider text-[var(--primary-foreground)]">
                {featured.competition.name.toUpperCase()}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                {formatKickoff(featured.utcDate)}
              </div>
            </div>
            <MatchTeamsRow m={featured} size="lg" />
            <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                <MatchMetaLine m={featured} />
              </div>
              <ChevronRight className="h-4 w-4 text-[var(--gold)]" />
            </div>
          </article>
        )}
        {!featured && !matchesQ.isLoading && !matchesQ.error && (
          <div className="glass-card rounded-2xl p-5 text-sm text-muted-foreground">
            World Cup fixtures will appear here when scheduled by the API.
          </div>
        )}
      </section>

      <SectionTitle>Upcoming Fixtures</SectionTitle>
      <div className="mb-7 space-y-3">
        {matchesQ.isLoading && <LoadingBlock />}
        {upcoming.map((m) => (
          <Link
            key={m.id}
            to="/matches"
            preload="intent"
            className="glass-card-soft flex items-center justify-between rounded-2xl px-4 py-4"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-base">
                <Flag code={m.homeTeam.tla} crest={m.homeTeam.crest} className="!h-6 !w-6 !p-1" />
                <span className="truncate font-semibold">{m.homeTeam.shortName}</span>
                <span className="text-xs text-muted-foreground">vs</span>
                <Flag code={m.awayTeam.tla} crest={m.awayTeam.crest} className="!h-6 !w-6 !p-1" />
                <span className="truncate font-semibold">{m.awayTeam.shortName}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatKickoff(m.utcDate)}
                </span>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>
        ))}
      </div>

      <SectionTitle icon={<TrendingUp className="h-4 w-4 text-[var(--gold)]" />}>
        Top Scorers
      </SectionTitle>
      <div className="mb-7 grid grid-cols-3 gap-3">
        {scorersQ.isLoading && (
          <div className="col-span-3">
            <LoadingBlock label="Loading top scorers…" />
          </div>
        )}
        {scorersQ.data?.scorers.slice(0, 3).map((s) => (
          <div key={s.player.id} className="glass-card-soft rounded-2xl p-3 text-center">
            <div className="mx-auto">
              <Flag code={s.team.tla} className="!h-12 !w-12 !text-xs" />
            </div>
            <div className="mt-2 truncate text-sm font-semibold">{s.player.name}</div>
            <div className="text-[11px] text-muted-foreground">{s.team.tla}</div>
            <div className="mt-1 text-xs font-bold text-[var(--gold)]">{s.goals} goals</div>
          </div>
        ))}
        {scorersQ.data && scorersQ.data.scorers.length === 0 && !scorersQ.isLoading && (
          <div className="col-span-3 glass-card rounded-2xl p-4 text-center text-sm text-muted-foreground">
            Scorer data will appear once the tournament starts.
          </div>
        )}
      </div>
    </PageShell>
  );
}

function SectionTitle({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center gap-2">
      {icon}
      <h2 className="text-lg font-bold">{children}</h2>
    </div>
  );
}
