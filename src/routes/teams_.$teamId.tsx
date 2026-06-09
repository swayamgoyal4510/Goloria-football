import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { PageShell, PageHeader, Flag, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import { ChevronLeft } from "lucide-react";
import { getTeamProfile } from "@/lib/football.functions";
import fifaRankings from "@/data/fifa-rankings.json";
import worldcupSquads from "@/data/worldcup-squads.json";

export const Route = createFileRoute("/teams_/$teamId")({
  component: TeamDetailsPage,
});

const countryGradients: Record<string, string> = {
  arg: "linear-gradient(135deg, rgba(108,190,255,0.18), rgba(255,255,255,0.05))",
  bra: "linear-gradient(135deg, rgba(0,140,70,0.20), rgba(255,215,0,0.06))",
  fra: "linear-gradient(135deg, rgba(0,85,164,0.20), rgba(239,65,53,0.06))",
  esp: "linear-gradient(135deg, rgba(173,21,25,0.20), rgba(250,165,1,0.06))",
  por: "linear-gradient(135deg, rgba(0,102,0,0.20), rgba(255,0,0,0.06))",
  ger: "linear-gradient(135deg, rgba(30,30,30,0.40), rgba(255,206,0,0.08))",
  eng: "linear-gradient(135deg, rgba(200,200,200,0.15), rgba(206,17,38,0.06))",
  ned: "linear-gradient(135deg, rgba(30,40,60,0.30), rgba(255,100,0,0.10))",
};

function getCountryGradient(teamId: string) {
  return countryGradients[teamId.toLowerCase()] || "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))";
}

function TeamDetailsPage() {
  const { teamId } = Route.useParams();
  const fn = useServerFn(getTeamProfile);
  const router = useRouter();

  const handleBack = () => {
    if (router.history.canGoBack()) {
      router.history.go(-1);
    } else {
      router.navigate({ to: "/teams-directory" });
    }
  };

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

  const { team, statusBadge, accentGradient } = query.data;

  // Merge live ranking data
  const liveRank: any = fifaRankings.find((r: any) => r.code === team.code);
  const displayRank = liveRank?.rankingPosition ?? liveRank?.rank ?? team.ranking;
  const displayPoints = liveRank?.rankingPoints ?? liveRank?.points;

  // Read local squad data
  const localSquad = (worldcupSquads as Record<string, any>)[teamId.toLowerCase()] || {
    goalkeepers: [], defenders: [], midfielders: [], forwards: []
  };

  const goalkeepers = localSquad.goalkeepers || [];
  const defenders = localSquad.defenders || [];
  const midfielders = localSquad.midfielders || [];
  const forwards = localSquad.forwards || [];

  const hasPlayers = goalkeepers.length > 0 || defenders.length > 0 || midfielders.length > 0 || forwards.length > 0;

  const renderSquadSection = (title: string, players: any[]) => {
    if (players.length === 0) return null;
    return (
      <div className="mb-5">
        <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.15em] mb-2 px-1 flex items-center gap-2">
          {title}
          <div className="h-px bg-border-subtle flex-1" />
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {players.map(p => (
            <div
              key={p.id}
              className="flex items-center gap-3 bg-[var(--card)] hover:bg-hover border border-border-subtle p-3 rounded-xl transition-colors cursor-default shadow-sm"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden bg-muted shrink-0 flex items-center justify-center text-[11px] font-bold text-muted-foreground relative border border-border-subtle">
                <span>{p.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()}</span>
                {p.photo && (
                  <img
                    src={p.photo}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover bg-muted"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-foreground/90 text-[14px] leading-snug">{p.name}</div>
                <div className="text-[11px] font-medium text-muted-foreground mt-0.5 uppercase tracking-wide">
                  {p.age ? `${p.age} YRS` : ''}
                </div>
              </div>
              {p.number && (
                <div className="text-[15px] font-black text-muted-foreground/50 px-2 shrink-0">
                  #{p.number}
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
      {/* 1. UNIFIED TEAM HEADER CARD */}
      <div
        className="bg-[#111] border border-white/10 rounded-2xl p-4 mb-6 shadow-md mt-0"
        style={{ backgroundImage: getCountryGradient(teamId) }}
      >
        <div className="flex items-start gap-4">
          <button
            onClick={handleBack}
            className="flex h-10 w-10 mt-0.5 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-white/10 active:scale-95 shrink-0"
            aria-label="Go back"
          >
            <ChevronLeft className="h-6 w-6 text-white" />
          </button>

          <div className="flex flex-col flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-white/10 bg-[#0a0a0a] shrink-0 shadow-inner">
                <Flag code={team.code} className="w-full h-full object-cover" />
              </div>
              <h1 className="text-2xl font-bold text-white leading-none tracking-tight truncate">{team.name}</h1>
            </div>

            <div className="flex items-center gap-2 text-[12px] text-white/50 font-medium mt-2">
              <span>Rank #{displayRank || '-'}</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span>{team.confederation || "FIFA"}</span>
            </div>

            {statusBadge && (
              <div className="mt-3">
                <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-bold px-2.5 py-1.5 rounded-lg uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm">
                  <span className="text-[12px] leading-none">🏆</span> {statusBadge}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. COMPACT SQUAD CARDS */}
      <section className="mb-8 relative z-10 px-4 sm:px-0 max-w-5xl sm:mx-auto">
        {hasPlayers ? (
          <div className="animate-fade-in">
            {renderSquadSection("Goalkeepers", goalkeepers)}
            {renderSquadSection("Defenders", defenders)}
            {renderSquadSection("Midfielders", midfielders)}
            {renderSquadSection("Forwards", forwards)}
          </div>
        ) : (
          <div className="text-center py-12">
            <span className="text-2xl mb-3 block opacity-40">⏳</span>
            <h3 className="text-[15px] font-bold text-foreground/70 mb-1">Squad Not Yet Announced</h3>
            <p className="text-[13px] text-muted-foreground">Official squad will be available soon.</p>
          </div>
        )}
      </section>
    </PageShell>
  );
}
