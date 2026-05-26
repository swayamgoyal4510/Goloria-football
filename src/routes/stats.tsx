import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Trophy, TrendingUp, Footprints } from "lucide-react";
import { PageShell, PageHeader, Flag, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import { getScorers, getStandings } from "@/lib/football.functions";

export const Route = createFileRoute("/stats")({ component: StatsPage });

const competitions = [
  { code: "PL", label: "Premier League" },
  { code: "PD", label: "La Liga" },
  { code: "SA", label: "Serie A" },
  { code: "BL1", label: "Bundesliga" },
  { code: "FL1", label: "Ligue 1" },
  { code: "CL", label: "Champions League" },
] as const;

function StatsPage() {
  const [comp, setComp] = useState<(typeof competitions)[number]["code"]>("PL");

  const scorersFn = useServerFn(getScorers);
  const standingsFn = useServerFn(getStandings);

  const scorersQ = useQuery({
    queryKey: ["stats", "scorers", comp],
    queryFn: () => scorersFn({ data: { competition: comp, limit: 10 } }),
    staleTime: 10 * 60_000,
  });

  const standingsQ = useQuery({
    queryKey: ["stats", "standings", comp],
    queryFn: () => standingsFn({ data: { competition: comp } }),
    staleTime: 10 * 60_000,
  });

  return (
    <PageShell>
      <PageHeader title="Stats" subtitle="Live leaderboards & insights" />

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

      <Section icon={<Footprints />} title="Top Scorers">
        {scorersQ.isLoading && <LoadingBlock label="Loading scorers…" />}
        {scorersQ.error && <ErrorBlock message={(scorersQ.error as Error).message} />}
        <div className="space-y-2.5">
          {scorersQ.data?.scorers.map((s, i) => (
            <div key={s.player.id} className="flex items-center gap-3 rounded-xl bg-black/20 p-3">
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
        </div>
      </Section>

      <Section icon={<TrendingUp />} title="Assists Leaderboard">
        <div className="space-y-2.5">
          {[...(scorersQ.data?.scorers ?? [])]
            .filter((s) => (s.assists ?? 0) > 0)
            .sort((a, b) => (b.assists ?? 0) - (a.assists ?? 0))
            .slice(0, 8)
            .map((s, i) => (
              <div key={s.player.id} className="flex items-center gap-3 rounded-xl bg-black/20 p-3">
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
          {scorersQ.data && scorersQ.data.scorers.every((s) => !s.assists) && (
            <div className="rounded-xl bg-black/20 p-3 text-xs text-muted-foreground">
              Assist data not provided for this competition.
            </div>
          )}
        </div>
      </Section>

      <Section icon={<Trophy />} title="League Standings">
        {standingsQ.isLoading && <LoadingBlock label="Loading standings…" />}
        {standingsQ.error && <ErrorBlock message={(standingsQ.error as Error).message} />}
        <div className="space-y-2">
          {standingsQ.data?.table.slice(0, 8).map((r) => (
            <div key={r.team.id} className="flex items-center gap-3 rounded-xl bg-black/20 px-3 py-2.5">
              <span
                className={
                  "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold " +
                  (r.position === 1
                    ? "bg-[var(--gold)] text-[var(--primary-foreground)]"
                    : "bg-[var(--gold)]/15 text-[var(--gold)]")
                }
              >
                {r.position}
              </span>
              <Flag code={r.team.tla} crest={r.team.crest} className="!h-8 !w-8" />
              <span className="flex-1 truncate text-sm font-bold">{r.team.shortName}</span>
              <div className="text-right">
                <div className="text-sm font-bold text-[var(--gold)]">{r.points}</div>
                <div className="text-[10px] text-muted-foreground">
                  {r.goalDifference > 0 ? "+" : ""}
                  {r.goalDifference} GD
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section icon={<TrendingUp />} title="Season Info">
        {standingsQ.data?.season && (
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex justify-between">
              <span>Competition</span>
              <span className="font-semibold text-foreground">{standingsQ.data.competition.name}</span>
            </li>
            <li className="flex justify-between">
              <span>Season starts</span>
              <span className="font-semibold text-foreground">
                {new Date(standingsQ.data.season.startDate).toLocaleDateString()}
              </span>
            </li>
            <li className="flex justify-between">
              <span>Season ends</span>
              <span className="font-semibold text-foreground">
                {new Date(standingsQ.data.season.endDate).toLocaleDateString()}
              </span>
            </li>
            <li className="flex justify-between">
              <span>Current matchday</span>
              <span className="font-semibold text-foreground">
                {standingsQ.data.season.currentMatchday}
              </span>
            </li>
            <li className="flex justify-between">
              <span>Teams</span>
              <span className="font-semibold text-foreground">{standingsQ.data.table.length}</span>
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
