import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { Bell, Clock, MapPin, ChevronRight, TrendingUp, Trophy } from "lucide-react";
import { PageShell, Flag, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import { getUpcomingMatches, getScorers, type ApiMatch } from "@/lib/football.functions";

export const Route = createFileRoute("/")({ component: Home });

function formatKickoff(utc: string) {
  const d = new Date(utc);
  return d.toLocaleString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Home() {
  const upcomingFn = useServerFn(getUpcomingMatches);
  const scorersFn = useServerFn(getScorers);

  const matchesQ = useQuery({
    queryKey: ["home", "upcoming-cl"],
    queryFn: () => upcomingFn({ data: { competition: "CL", limit: 6 } }),
    staleTime: 5 * 60_000,
  });

  const scorersQ = useQuery({
    queryKey: ["home", "scorers-cl"],
    queryFn: () => scorersFn({ data: { competition: "CL", limit: 3 } }),
    staleTime: 10 * 60_000,
  });

  const featured: ApiMatch | undefined = matchesQ.data?.matches[0];
  const upcoming = matchesQ.data?.matches.slice(1, 4) ?? [];

  return (
    <PageShell>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-1 block h-9 w-1 rounded-full bg-[var(--gold)]" />
          <div>
            <h1 className="text-[28px] leading-tight font-bold">Football Live</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Champions League · Real fixtures & stats
            </p>
          </div>
        </div>
        <button className="rounded-full p-2 text-muted-foreground hover:text-foreground">
          <Bell className="h-5 w-5" />
        </button>
      </div>

      {/* Featured Match */}
      <SectionTitle icon={<Trophy className="h-4 w-4 text-[var(--gold)]" />}>
        Featured Match
      </SectionTitle>
      <section className="mb-7">
        {matchesQ.isLoading && <LoadingBlock label="Loading featured match…" />}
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
            <div className="grid grid-cols-3 items-center">
              <div className="flex flex-col items-center gap-2">
                <Flag code={featured.homeTeam.tla} crest={featured.homeTeam.crest} className="!h-16 !w-16" />
                <div className="text-center">
                  <div className="font-bold">{featured.homeTeam.shortName}</div>
                  <div className="text-xs text-muted-foreground">{featured.homeTeam.tla}</div>
                </div>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xs font-semibold text-muted-foreground">VS</span>
                <div className="mt-1 h-0.5 w-10 rounded-full bg-[var(--gold)]" />
              </div>
              <div className="flex flex-col items-center gap-2">
                <Flag code={featured.awayTeam.tla} crest={featured.awayTeam.crest} className="!h-16 !w-16" />
                <div className="text-center">
                  <div className="font-bold">{featured.awayTeam.shortName}</div>
                  <div className="text-xs text-muted-foreground">{featured.awayTeam.tla}</div>
                </div>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {featured.stage.replaceAll("_", " ")}
                {featured.group ? ` · ${featured.group.replaceAll("_", " ")}` : ""}
              </div>
              <ChevronRight className="h-4 w-4 text-[var(--gold)]" />
            </div>
          </article>
        )}
      </section>

      {/* Upcoming */}
      <SectionTitle>Upcoming Matches</SectionTitle>
      <div className="mb-7 space-y-3">
        {matchesQ.isLoading && <LoadingBlock />}
        {upcoming.map((m) => (
          <Link
            key={m.id}
            to="/matches"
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

      {/* Top scorers */}
      <SectionTitle icon={<TrendingUp className="h-4 w-4 text-[var(--gold)]" />}>
        Players to Watch
      </SectionTitle>
      <div className="mb-7 grid grid-cols-3 gap-3">
        {scorersQ.isLoading && (
          <div className="col-span-3">
            <LoadingBlock label="Loading top scorers…" />
          </div>
        )}
        {scorersQ.data?.scorers.map((s) => (
          <div key={s.player.id} className="glass-card-soft rounded-2xl p-3 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[var(--gold)] p-1.5">
              <img src={s.team.crest} alt={s.team.tla} className="h-full w-full object-contain" />
            </div>
            <div className="mt-2 truncate text-sm font-semibold">{s.player.name}</div>
            <div className="text-[11px] text-muted-foreground">{s.team.tla}</div>
            <div className="mt-1 text-xs font-bold text-[var(--gold)]">{s.goals} goals</div>
          </div>
        ))}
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
