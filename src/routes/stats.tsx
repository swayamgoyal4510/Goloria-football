import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { Trophy, TrendingUp, Footprints, GitBranch } from "lucide-react";
import { PageShell, PageHeader, Flag, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import { getScorers, getStandings } from "@/lib/football.functions";
import { ENABLE_KNOCKOUT } from "@/lib/feature-flags";

export const Route = createFileRoute("/stats")({ component: StatsPage });

function StatsPage() {
  const search = useSearch({ strict: false });
  const seasonId = (search as any).season || "wc-2022";

  const scorersFn = useServerFn(getScorers);
  const standingsFn = useServerFn(getStandings);

  const scorersQ = useQuery({
    queryKey: ["wc", "scorers", seasonId],
    queryFn: () => scorersFn({ data: { limit: 10, seasonId } }),
    staleTime: 10 * 60_000,
  });

  const standingsQ = useQuery({
    queryKey: ["wc", "standings", seasonId],
    queryFn: () => standingsFn({ data: { seasonId } }),
    staleTime: 10 * 60_000,
  });

  const assistsLeaderboard = useMemo(() => {
    return [...(scorersQ.data?.scorers ?? [])]
      .filter((s) => (s.assists ?? 0) > 0)
      .sort((a, b) => (b.assists ?? 0) - (a.assists ?? 0))
      .slice(0, 8);
  }, [scorersQ.data]);

  const groupLeaders = useMemo(() => {
    return (standingsQ.data?.groups ?? []).map((g) => ({
      group: g.group,
      leader: g.table[0],
    }));
  }, [standingsQ.data]);

  return (
    <PageShell>
      <PageHeader title="Stats" subtitle="World Cup · Golden Boot race" />

      {ENABLE_KNOCKOUT && (
        <Link
          to="/bracket"
          preload="intent"
          className="glass-card-soft mb-5 flex items-center justify-between rounded-2xl px-4 py-3"
        >
          <div className="flex items-center gap-2 text-sm font-semibold">
            <GitBranch className="h-4 w-4 text-[var(--gold)]" />
            View knockout bracket
          </div>
          <span className="text-xs text-muted-foreground">R16 → Final</span>
        </Link>
      )}

      <Section icon={<Footprints />} title="Top Scorers">
        {scorersQ.isLoading && <LoadingBlock label="Loading scorers…" />}
        {scorersQ.error && <ErrorBlock message={(scorersQ.error as Error).message} />}
        <div className="space-y-2.5">
          {scorersQ.data?.scorers.map((s, i) => (
            <div key={s.player.id} className="flex items-center gap-3 rounded-xl bg-[var(--card-2)] p-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--gold)]/15 text-xs font-bold text-[var(--gold)]">
                {i + 1}
              </span>
              <Flag code={s.team.tla} crest={s.team.crest} className="!h-10 !w-10" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-bold">{s.player.name}</div>
                <div className="text-xs text-muted-foreground">
                  {s.team.name}
                  {s.player.nationality ? ` · ${s.player.nationality}` : ""}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-[var(--gold)]">{s.goals}</div>
                <div className="text-[10px] text-muted-foreground">GOALS</div>
              </div>
            </div>
          ))}
          {scorersQ.data && scorersQ.data.scorers.length === 0 && !scorersQ.isLoading && (
            <div className="rounded-xl bg-[var(--card-2)] p-3 text-xs text-muted-foreground">
              Top scorers will appear once the tournament begins.
            </div>
          )}
        </div>
      </Section>

      {assistsLeaderboard.length > 0 && (
        <Section icon={<TrendingUp />} title="Assists">
          <div className="space-y-2.5">
            {assistsLeaderboard.map((s, i) => (
              <div key={s.player.id} className="flex items-center gap-3 rounded-xl bg-[var(--card-2)] p-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--gold)]/15 text-xs font-bold text-[var(--gold)]">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold">{s.player.name}</div>
                  <div className="text-xs text-muted-foreground">{s.team.name}</div>
                </div>
                <div className="text-sm font-bold text-[var(--gold)]">{s.assists} assists</div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {groupLeaders.length > 0 && (
        <Section icon={<Trophy />} title="Group Leaders">
          {standingsQ.isLoading && <LoadingBlock label="Loading groups…" />}
          <div className="space-y-2">
            {groupLeaders.map(({ group, leader }) =>
              leader ? (
                <div
                  key={group}
                  className="flex items-center gap-3 rounded-xl bg-[var(--card-2)] px-3 py-2.5"
                >
                  <span className="w-16 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.replace(/^GROUP_/i, "Grp ")}
                  </span>
                  <Flag code={leader.team.tla} crest={leader.team.crest} className="!h-8 !w-8" />
                  <span className="flex-1 truncate text-sm font-bold">{leader.team.shortName}</span>
                  <div className="text-sm font-bold text-[var(--gold)]">{leader.points} pts</div>
                </div>
              ) : null,
            )}
          </div>
        </Section>
      )}

      <Section icon={<TrendingUp />} title="Tournament Info">
        {standingsQ.data?.season && (
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex justify-between">
              <span>Competition</span>
              <span className="font-semibold text-foreground">
                {standingsQ.data.competition.name}
              </span>
            </li>
            <li className="flex justify-between">
              <span>Starts</span>
              <span className="font-semibold text-foreground">
                {new Date(standingsQ.data.season.startDate).toLocaleDateString()}
              </span>
            </li>
            <li className="flex justify-between">
              <span>Ends</span>
              <span className="font-semibold text-foreground">
                {new Date(standingsQ.data.season.endDate).toLocaleDateString()}
              </span>
            </li>
            <li className="flex justify-between">
              <span>Groups</span>
              <span className="font-semibold text-foreground">
                {standingsQ.data.groups.length}
              </span>
            </li>
          </ul>
        )}
      </Section>
    </PageShell>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="glass-card mb-5 rounded-2xl p-4">
      <div className="mb-4 flex items-center gap-2">
        <span className="text-[var(--gold)] [&>svg]:h-5 [&>svg]:w-5">{icon}</span>
        <h2 className="text-base font-bold text-[var(--gold)]">{title}</h2>
      </div>
      {children}
    </section>
  );
}
