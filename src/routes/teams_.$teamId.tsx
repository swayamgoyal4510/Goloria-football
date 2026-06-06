import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { PageShell, PageHeader, Flag, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import { getTeamProfile } from "@/lib/football.functions";
import fifaRankings from "@/data/fifa-rankings.json";

export const Route = createFileRoute("/teams_/$teamId")({
  component: TeamDetailsPage,
});

function TeamDetailsPage() {
  const { teamId } = Route.useParams();
  const fn = useServerFn(getTeamProfile);

  const query = useQuery({
    queryKey: ["teamProfile", teamId],
    queryFn: () => fn({ data: { teamId } }),
    staleTime: 5 * 60_000,
  });

  if (query.isLoading) {
    return (
      <PageShell>
        <PageHeader title="Team Details" showBackButton hideSeasonSelector fallbackRoute="/teams-directory" />
        <LoadingBlock label="Loading team profile..." />
      </PageShell>
    );
  }

  if (query.error || !query.data) {
    return (
      <PageShell>
        <PageHeader title="Team Details" showBackButton hideSeasonSelector fallbackRoute="/teams-directory" />
        <ErrorBlock message={query.error?.message ?? "Failed to load team data"} />
      </PageShell>
    );
  }

  const { team, coach, squad, stats } = query.data;

  // Merge live ranking data
  const liveRank = fifaRankings.find((r: any) => r.code === team.code);
  const displayRank = liveRank?.rankingPosition ?? team.ranking;
  const displayPoints = liveRank?.rankingPoints;
  const lastUpdated = liveRank?.lastUpdated;

  // Group squad by position
  const goalkeepers = squad.filter(p => p.position === "Goalkeeper");
  const defenders = squad.filter(p => p.position === "Defender");
  const midfielders = squad.filter(p => p.position === "Midfielder");
  const forwards = squad.filter(p => p.position === "Attacker" || p.position === "Forward");

  const renderSquadSection = (title: string, players: typeof squad) => {
    if (players.length === 0) return null;
    return (
      <div className="mb-6">
        <h3 className="text-[13px] font-bold text-muted-foreground uppercase tracking-wider mb-3">{title}</h3>
        <div className="flex flex-col gap-2">
          {players.map(p => (
            <div key={p.id} className="flex items-center gap-4 bg-[var(--card)] border border-border-subtle p-3 rounded-2xl">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-[#222] shrink-0 border border-border-subtle">
                <img src={p.photo} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-foreground truncate text-[15px]">{p.name}</div>
                <div className="text-[12px] text-muted-foreground">{p.position}</div>
              </div>
              {p.number && (
                <div className="text-xl font-black text-white/20 px-2 italic">
                  {p.number}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <PageShell>
      <PageHeader title={team.name} showBackButton hideSeasonSelector fallbackRoute="/teams-directory" />

      {/* 1. Team Overview */}
      <section className="mb-8 mt-2 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-border-subtle bg-[#222] shadow-2xl mb-4">
          <Flag code={team.code} className="w-full h-full object-cover" />
        </div>
        <h1 className="text-2xl font-black text-foreground">{team.name}</h1>
        <div className="flex flex-col items-center gap-1 mt-2">
          <span className="text-[14px] font-semibold text-muted-foreground">
            {displayRank ? `Rank #${displayRank}` : "Unranked"}
          </span>
          {displayPoints && (
            <span className="text-[13px] text-gold/90 font-medium">
              {displayPoints} pts
            </span>
          )}
        </div>
      </section>

      {/* 4. Team Statistics */}
      {stats && (
        <section className="mb-8 grid grid-cols-3 gap-3">
          <div className="bg-[var(--card)] border border-border-subtle rounded-2xl p-4 flex flex-col items-center justify-center text-center">
            <div className="text-2xl font-black text-foreground mb-1">{stats.appearances}</div>
            <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Appearances</div>
          </div>
          <div className="bg-[var(--card)] border border-border-subtle rounded-2xl p-4 flex flex-col items-center justify-center text-center">
            <div className="text-2xl font-black text-foreground mb-1">{stats.bestFinish}</div>
            <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Best Finish</div>
          </div>
          <div className="bg-[var(--card)] border border-border-subtle rounded-2xl p-4 flex flex-col items-center justify-center text-center">
            <div className="text-2xl font-black text-foreground mb-1">{stats.titlesWon}</div>
            <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Titles Won</div>
          </div>
        </section>
      )}

      {/* Fallback if no squad/manager data */}
      {squad.length === 0 && !coach && (
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6 text-center mb-8">
          <div className="text-blue-500 font-bold mb-2">Squad Not Available</div>
          <div className="text-sm text-blue-500/80">
            Official squad information is not available yet for {team.name}.
          </div>
        </div>
      )}

      {/* 2. Manager */}
      {coach && (
        <section className="mb-8">
          <h2 className="text-lg font-black text-foreground mb-4 flex items-center gap-2">
            Manager
          </h2>
          <div className="flex gap-4 bg-[var(--card)] border border-border-subtle p-4 rounded-3xl items-center">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-[#222] shrink-0 border border-border-subtle">
              <img src={coach.photo} alt={coach.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-bold text-[17px] text-foreground mb-1">{coach.name}</div>
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <span>{coach.nationality}</span>
                {coach.age && <span>• {coach.age} yrs</span>}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Squad */}
      {squad.length > 0 && (
        <section>
          <h2 className="text-lg font-black text-foreground mb-4">Official Squad</h2>
          {renderSquadSection("Goalkeepers", goalkeepers)}
          {renderSquadSection("Defenders", defenders)}
          {renderSquadSection("Midfielders", midfielders)}
          {renderSquadSection("Forwards", forwards)}
        </section>
      )}
    </PageShell>
  );
}
