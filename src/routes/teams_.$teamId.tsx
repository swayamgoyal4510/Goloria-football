import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { PageShell, PageHeader, Flag, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import { getTeamProfile } from "@/lib/football.functions";
import fifaRankings from "@/data/fifa-rankings.json";
import { Trophy, Activity, Medal, Star, Shield, Info, Calendar } from "lucide-react";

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

  const { team, coach, squad, stats, overview, captain, topPlayers, recentForm, statusBadge, worldCupRecord, accentGradient } = query.data;

  // Merge live ranking data
  const liveRank: any = fifaRankings.find((r: any) => r.code === team.code);
  const displayRank = liveRank?.rankingPosition ?? liveRank?.rank ?? team.ranking;
  const displayPoints = liveRank?.rankingPoints ?? liveRank?.points;

  // Group squad by position
  const goalkeepers = squad.filter(p => p.position === "Goalkeeper");
  const defenders = squad.filter(p => p.position === "Defender");
  const midfielders = squad.filter(p => p.position === "Midfielder");
  const forwards = squad.filter(p => p.position === "Attacker" || p.position === "Forward");

  const renderSquadSection = (title: string, players: typeof squad) => {
    if (players.length === 0) return null;
    return (
      <div className="mb-6">
        <h3 className="text-[13px] font-bold text-muted-foreground uppercase tracking-wider mb-3">{title} ({players.length})</h3>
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
      {/* 1. HEADER (Medium Height) */}
      <div className={`relative pt-12 pb-6 px-6 -mx-6 -mt-6 mb-6 border-b border-border-subtle bg-gradient-to-b ${accentGradient || 'from-background to-background'}`}>
        <div className="absolute top-0 left-0 w-full">
          <PageHeader title="" showBackButton hideSeasonSelector fallbackRoute="/teams-directory" />
        </div>
        <div className="flex flex-col items-center justify-center text-center mt-6">
          {statusBadge && (
            <div className="bg-background/80 backdrop-blur-md border border-border-subtle px-3 py-1 rounded-full text-[11px] font-bold text-foreground mb-3 shadow-sm inline-flex items-center gap-1.5">
              {statusBadge}
            </div>
          )}
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-border-subtle bg-[#222] shadow-xl mb-3 relative z-10">
            <Flag code={team.code} className="w-full h-full object-cover" />
          </div>
          <h1 className="text-2xl font-black text-foreground mb-2">{team.name}</h1>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="text-[13px] font-semibold text-foreground">Rank #{displayRank || '-'}</span>
            <span className="text-muted-foreground text-[10px]">●</span>
            {displayPoints && (
              <>
                <span className="text-[13px] font-semibold text-foreground">{displayPoints} pts</span>
                <span className="text-muted-foreground text-[10px]">●</span>
              </>
            )}
            <span className="text-[13px] font-semibold text-muted-foreground">{team.confederation || "FIFA"}</span>
          </div>
        </div>
      </div>

      {/* 2. TEAM SNAPSHOT */}
      <section className="mb-6">
        <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3 px-1">Team Snapshot</h2>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-[var(--card)] border border-border-subtle rounded-2xl p-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Activity className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-muted-foreground">FIFA Rank</span>
              <span className="text-[13px] font-bold text-foreground">#{displayRank || '-'}</span>
            </div>
          </div>
          <div className="bg-[var(--card)] border border-border-subtle rounded-2xl p-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold">
              <Trophy className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-muted-foreground">World Titles</span>
              <span className="text-[13px] font-bold text-foreground">{worldCupRecord?.titles || 0}</span>
            </div>
          </div>
          <div className="bg-[var(--card)] border border-border-subtle rounded-2xl p-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500">
              <Shield className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-muted-foreground">Confederation</span>
              <span className="text-[13px] font-bold text-foreground">{team.confederation || 'FIFA'}</span>
            </div>
          </div>
          {captain && (
            <div className="bg-[var(--card)] border border-border-subtle rounded-2xl p-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-[#222] border border-border-subtle shrink-0">
                <img src={captain.photoUrl} alt={captain.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-[10px] uppercase font-bold text-muted-foreground">Captain</span>
                <span className="text-[13px] font-bold text-foreground truncate">{captain.name}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. WORLD CUP RECORD */}
      {worldCupRecord && (
        <section className="mb-6">
          <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3 px-1">World Cup Record</h2>
          <div className="bg-[var(--card)] border border-border-subtle rounded-[20px] p-4 flex items-center justify-between">
            <div className="flex flex-col items-center text-center">
              <span className="text-xl font-black text-foreground mb-1">{worldCupRecord.titles}</span>
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Titles</span>
            </div>
            <div className="h-8 w-px bg-border-subtle"></div>
            <div className="flex flex-col items-center text-center">
              <span className="text-xl font-black text-foreground mb-1">{worldCupRecord.runnerUp}</span>
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Runner-up</span>
            </div>
            <div className="h-8 w-px bg-border-subtle"></div>
            <div className="flex flex-col items-center text-center">
              <span className="text-[15px] font-black text-foreground mb-1 h-[28px] flex items-center">{worldCupRecord.bestFinish}</span>
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Best Finish</span>
            </div>
            <div className="h-8 w-px bg-border-subtle"></div>
            <div className="flex flex-col items-center text-center">
              <span className="text-[15px] font-black text-foreground mb-1 h-[28px] flex items-center">{worldCupRecord.lastTitle || '-'}</span>
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Last Title</span>
            </div>
          </div>
        </section>
      )}

      {/* 4. QUICK FACTS */}
      <section className="mb-8">
        <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3 px-1">Quick Facts</h2>
        <div className="grid grid-cols-2 gap-2">
          {coach && (
            <div className="bg-[var(--card)] border border-border-subtle rounded-2xl p-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-[#222] shrink-0 border border-border-subtle">
                <img src={coach.photo || coach.photoUrl} alt={coach.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Coach</span>
                <span className="text-[13px] font-bold text-foreground truncate">{coach.name}</span>
              </div>
            </div>
          )}
          <div className="bg-[var(--card)] border border-border-subtle rounded-2xl p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-background border border-border-subtle shrink-0 flex items-center justify-center text-foreground">
               <Calendar className="w-4 h-4" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">WC Appearances</span>
              <span className="text-[13px] font-bold text-foreground truncate">{stats?.appearances || 0} Tournaments</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RECENT MATCHES */}
      {recentForm && recentForm.length > 0 && (
        <section className="mb-8">
          <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3 px-1">Recent Matches</h2>
          <div className="flex flex-col gap-2">
            {recentForm.map((match: any, index: number) => (
              <div key={index} className="bg-[var(--card)] border border-border-subtle rounded-[16px] p-3 flex items-center justify-between">
                <div className="flex items-center gap-3 w-[45%]">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[12px] font-black shrink-0
                    ${match.result === 'W' ? 'bg-green-500/20 text-green-500' : 
                      match.result === 'L' ? 'bg-red-500/20 text-red-500' : 
                      'bg-yellow-500/20 text-yellow-500'}`}>
                    {match.result}
                  </div>
                  <div className="flex items-center gap-2 overflow-hidden">
                    <Flag code={match.opponentCode} className="w-5 h-5 rounded-full shrink-0 border border-border-subtle" />
                    <span className="text-[14px] font-bold text-foreground truncate">{match.opponent}</span>
                  </div>
                </div>
                
                <div className="w-[20%] text-center">
                  <span className="text-[15px] font-black text-foreground bg-background border border-border-subtle px-2 py-1 rounded-md">
                    {match.score}
                  </span>
                </div>
                
                <div className="w-[35%] flex flex-col items-end text-right">
                  <span className="text-[11px] font-bold text-foreground truncate max-w-full">{match.competition}</span>
                  <span className="text-[10px] font-medium text-muted-foreground">{match.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. TOP PLAYERS */}
      {topPlayers && topPlayers.length > 0 && (
        <section className="mb-8">
          <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3 px-1">Top Players</h2>
          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-2 -mx-4 px-4">
            {topPlayers.map((player: any, idx: number) => (
              <div key={idx} className="bg-[var(--card)] border border-border-subtle rounded-[20px] p-3 w-[140px] shrink-0 snap-start flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-[#222] border border-border-subtle mb-2">
                  <img src={player.photoUrl} alt={player.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-[13px] font-bold text-foreground leading-tight mb-0.5 line-clamp-1">{player.name}</h3>
                <span className="text-[10px] font-bold text-muted-foreground uppercase">{player.position}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. TEAM OVERVIEW */}
      {overview && (
        <section className="mb-8">
          <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3 px-1">Team Overview</h2>
          <p className="text-[14px] leading-relaxed text-muted-foreground px-1">
            {overview}
          </p>
        </section>
      )}

      {/* Fallback if no squad/manager data */}
      {squad.length === 0 && !coach && (!topPlayers || topPlayers.length === 0) && (
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-[20px] p-6 text-center mb-8">
          <div className="text-blue-500 font-bold mb-2">Squad Not Available</div>
          <div className="text-sm text-blue-500/80">
            Official squad information is not available yet for {team.name}.
          </div>
        </div>
      )}

      {/* 8. OFFICIAL SQUAD */}
      {squad.length > 0 && (
        <section className="mb-10">
          <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-4 px-1">Official Squad</h2>
          {renderSquadSection("Goalkeepers", goalkeepers)}
          {renderSquadSection("Defenders", defenders)}
          {renderSquadSection("Midfielders", midfielders)}
          {renderSquadSection("Forwards", forwards)}
        </section>
      )}
    </PageShell>
  );
}
