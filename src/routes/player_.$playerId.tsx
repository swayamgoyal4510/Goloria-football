import { createFileRoute, useRouter } from "@tanstack/react-router";
import { PLAYERS } from "@/lib/players";
import { PLAYER_DETAILS, PlayerStats } from "@/lib/player-stats";
import { PageShell } from "@/components/PageShell";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { ChevronLeft, Trophy, MapPin, Star, Award, Shield, Timer, Goal } from "lucide-react";

export const Route = createFileRoute("/player_/$playerId")({
  component: PlayerProfilePage,
});

function PlayerProfilePage() {
  const { playerId } = Route.useParams();
  const router = useRouter();

  const player = PLAYERS.find((p) => String(p.id) === playerId);
  const details = PLAYER_DETAILS[playerId];

  if (!player) {
    return (
      <div className="min-h-screen bg-background p-5 pt-12 flex flex-col items-center justify-center text-foreground">
        <h2 className="text-xl font-bold mb-4">Player not found</h2>
        <button onClick={() => router.history.back()} className="px-4 py-2 bg-card rounded-lg border border-border-subtle">
          Go Back
        </button>
      </div>
    );
  }

  if (import.meta.env.DEV) {
    if (!details || !details.tournaments?.length || !details.legacy?.summary || !details.achievements || Object.keys(details.achievements).length === 0) {
      console.warn(`[DATA AUDIT REQUIRED] Player ${player.name} (${player.id}) has incomplete historical data.`);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      {/* 1. OVERVIEW (HERO) */}
      <div className="relative pt-6 pb-3 px-5 bg-gradient-to-b from-[#1a1c23] to-background border-b border-border-subtle">
        <div className="flex items-center gap-3 mb-2 relative z-10">
          <button 
            onClick={() => router.history.back()}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/40 border border-white/10 text-white active:scale-95 transition-transform"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Player Profile
          </span>
        </div>

        <div className="flex flex-col items-center text-center relative z-10">
          <PlayerAvatar name={player.name} image={player.image} className="!w-24 !h-24 shadow-xl border-4 border-background mb-3" />
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">{player.name}</h1>
          <div className="text-sm font-medium text-muted-foreground flex items-center gap-2 justify-center">
            <span>{player.country}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
            <span>{player.position}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
            <span>{player.era}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[480px] px-5 pt-4 space-y-6">
        {/* 2. CAREER STATISTICS */}
        <section>
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-muted-foreground mb-3 px-1">Career Statistics</h2>
          <div className="grid grid-cols-3 gap-2">
            <StatCard 
              icon={<MapPin className="w-3.5 h-3.5 text-emerald-500" />} 
              label="World Cups" 
              value={details?.career?.appearances ?? player.worldCups.length ?? "—"} 
            />
            <StatCard 
              icon={<Timer className="w-3.5 h-3.5 text-blue-500" />} 
              label="Matches" 
              value={details?.career?.matchesPlayed ?? "—"} 
            />
            <StatCard 
              icon={<Goal className="w-3.5 h-3.5 text-[var(--gold)]" />} 
              label="Goals" 
              value={details?.career?.goals ?? "—"} 
            />
            <StatCard 
              icon={<Star className="w-3.5 h-3.5 text-purple-500" />} 
              label="Assists" 
              value={details?.career?.assists ?? "—"} 
            />
            <StatCard 
              icon={<Shield className="w-3.5 h-3.5 text-teal-500" />} 
              label="Clean Sheets" 
              value={details?.career?.cleanSheets ?? "—"} 
            />
            <StatCard 
              icon={<Timer className="w-3.5 h-3.5 text-orange-500" />} 
              label="Minutes" 
              value={details?.career?.minutesPlayed ?? "—"} 
            />
          </div>
        </section>

        {/* 3. TOURNAMENT HISTORY */}
        <section>
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-muted-foreground mb-3 px-1">Tournament History</h2>
          {!details?.tournaments || details.tournaments.length === 0 ? (
            <div className="bg-[var(--card)] border border-border-subtle rounded-2xl p-4 text-sm text-muted-foreground text-center">
              Tournament data unavailable
            </div>
          ) : (
            <div className="bg-[var(--card)] border border-border-subtle rounded-2xl overflow-hidden">
              {details.tournaments.map((tourney, idx) => (
                <div key={tourney.year} className={`p-4 ${idx !== 0 ? 'border-t border-border-subtle' : ''}`}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="text-lg font-bold text-foreground">{tourney.year}</div>
                    {tourney.stageReached && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-foreground/5 px-2 py-1 rounded">
                        {tourney.stageReached}
                      </span>
                    )}
                  </div>
                  
                  {(tourney.matches !== undefined || tourney.goals !== undefined || tourney.assists !== undefined || tourney.cleanSheets !== undefined) && (
                    <div className="flex flex-wrap gap-4 mt-3">
                      {tourney.matches !== undefined && <span className="text-xs text-muted-foreground"><strong className="text-foreground">{tourney.matches}</strong> Matches</span>}
                      {tourney.goals !== undefined && <span className="text-xs text-muted-foreground"><strong className="text-foreground">{tourney.goals}</strong> Goals</span>}
                      {tourney.assists !== undefined && <span className="text-xs text-muted-foreground"><strong className="text-foreground">{tourney.assists}</strong> Assists</span>}
                      {tourney.cleanSheets !== undefined && <span className="text-xs text-muted-foreground"><strong className="text-foreground">{tourney.cleanSheets}</strong> Clean Sheets</span>}
                    </div>
                  )}
                  
                  {tourney.awards && tourney.awards.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {tourney.awards.map(award => (
                        <span key={award} className="flex items-center gap-1 text-[10px] font-bold text-[var(--gold-text)] bg-[var(--gold)]/10 border border-[var(--gold)]/20 px-2 py-1 rounded-md">
                          <Trophy className="w-3 h-3 shrink-0" /> {award}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 4. ACHIEVEMENTS & AWARDS */}
        {details?.achievements && (Object.keys(details.achievements).length > 0) && (
          <section>
            <h2 className="text-[13px] font-bold uppercase tracking-wider text-muted-foreground mb-3 px-1">Achievements</h2>
            <div className="bg-[var(--card)] border border-border-subtle rounded-2xl p-4 flex flex-col gap-3">
              {details.achievements.titles !== undefined && (
                <AchievementRow icon={<Trophy className="w-5 h-5 text-[var(--gold)]" />} label="World Cup Titles" value={details.achievements.titles} />
              )}
              {details.achievements.goldenBalls !== undefined && (
                <AchievementRow icon={<Award className="w-5 h-5 text-[var(--gold)]" />} label="Golden Balls" value={details.achievements.goldenBalls} />
              )}
              {details.achievements.goldenBoots !== undefined && (
                <AchievementRow icon={<Award className="w-5 h-5 text-amber-600" />} label="Golden Boots" value={details.achievements.goldenBoots} />
              )}
              {details.achievements.youngPlayer !== undefined && (
                <AchievementRow icon={<Star className="w-5 h-5 text-emerald-500" />} label="Young Player Awards" value={details.achievements.youngPlayer} />
              )}
              
              {details.achievements.otherRecords && details.achievements.otherRecords.map((record, i) => (
                <div key={i} className="flex items-center gap-3 py-1">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <Star className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <span className="text-sm font-medium text-foreground leading-snug">{record}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. LEGACY */}
        <section>
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-muted-foreground mb-3 px-1">Legacy</h2>
          <div className="bg-[var(--card)] border border-border-subtle rounded-2xl p-5 space-y-4">
            <div>
              <p className="text-[14px] leading-relaxed text-[#c0c0c0]">
                {details?.legacy?.summary || `${player.name} is a World Cup legend who represented ${player.country} across ${player.worldCups.length} tournaments.`}
              </p>
            </div>
            {details?.legacy?.rememberedFor && (
              <div className="pt-4 border-t border-border-subtle">
                <div className="text-[11px] font-bold uppercase text-muted-foreground mb-1">Remembered For</div>
                <p className="text-[14px] leading-relaxed text-foreground">
                  {details.legacy.rememberedFor}
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) {
  return (
    <div className="bg-[var(--card)] border border-border-subtle rounded-[14px] p-2.5 flex flex-col gap-1.5">
      <div className="flex items-center gap-1.5">
        <div className="opacity-80 shrink-0">{icon}</div>
        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider leading-[1.1]">{label}</span>
      </div>
      <div className="text-[20px] font-bold text-foreground leading-none">
        {value}
      </div>
    </div>
  );
}

function AchievementRow({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) {
  return (
    <div className="flex items-center justify-between py-1">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center shrink-0 border border-border-subtle">
          {icon}
        </div>
        <span className="text-sm font-bold text-foreground">{label}</span>
      </div>
      <span className="text-lg font-bold text-foreground pr-2">{value}</span>
    </div>
  );
}
