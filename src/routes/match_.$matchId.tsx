import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { PageShell, PageHeader, Flag, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import { getMatchDetails } from "@/lib/football.functions";
import { LIVE_MODE } from "@/lib/feature-flags";
import { MapPin, Calendar, Clock } from "lucide-react";

export const Route = createFileRoute("/match_/$matchId")({
  component: MatchDetailsPage,
});

function MatchDetailsPage() {
  const { matchId } = Route.useParams();
  const matchFn = useServerFn(getMatchDetails);

  const { data, isLoading, error } = useQuery({
    queryKey: ["wc", "match", matchId],
    queryFn: () => matchFn({ data: { matchId } }),
    staleTime: 60_000,
    // Only refetch frequently if it's a live match, otherwise don't
    refetchInterval: (q) => (q.state.data?.match?.status === "LIVE" ? 60_000 : false),
  });

  if (isLoading) {
    return (
      <PageShell>
        <PageHeader title="Match Details" showBackButton hideSeasonSelector />
        <LoadingBlock label="Loading match data..." />
      </PageShell>
    );
  }

  if (error || !data?.match) {
    return (
      <PageShell>
        <PageHeader title="Match Details" showBackButton hideSeasonSelector />
        <ErrorBlock message="Match not found or data is unavailable." />
      </PageShell>
    );
  }

  const match = data.match;
  const isUpcoming = match.status === "NS" || match.status === "SCHEDULED";
  const isLive = match.status === "LIVE" || match.status === "1H" || match.status === "2H" || match.status === "HT";
  const isFinished = !isUpcoming && !isLive;

  const kickOffDate = new Date(match.utcDate);
  const timeFormatter = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
  const dateFormatter = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });

  return (
    <PageShell>
      <PageHeader title="Match Details" subtitle={match.competition.name} showBackButton hideSeasonSelector />

      <div className="bg-[var(--card)] rounded-[24px] border border-border-subtle overflow-hidden mt-2">
        {/* MATCH HERO */}
        <div className="relative pt-8 pb-10 px-5 bg-gradient-to-b from-muted to-transparent border-b border-border-subtle">
          
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">{match.competition.name}</span>
              <span className="w-1 h-1 bg-border-subtle rounded-full" />
              <span className="text-[11px] font-bold text-primary uppercase tracking-widest">{match.stage}</span>
            </div>
            {isLive && (
              <div className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded text-[10px] font-bold text-red-500 tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                LIVE
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            {/* Home */}
            <div className="flex flex-col items-center gap-3 flex-1 w-0">
              <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg border border-border-subtle bg-muted">
                <Flag code={match.homeTeam.tla} crest={match.homeTeam.crest} className="w-full h-full object-cover" />
              </div>
              <h2 className="text-sm md:text-base font-bold text-foreground text-center truncate w-full" title={match.homeTeam.name}>
                {match.homeTeam.shortName || match.homeTeam.name}
              </h2>
            </div>

            {/* Score / VS */}
            <div className="flex flex-col items-center justify-center px-4 shrink-0">
              {isUpcoming ? (
                <div className="text-2xl font-black text-muted-foreground tracking-widest mb-1">VS</div>
              ) : (
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-[44px] font-black text-foreground leading-none tracking-tighter">
                    {match.score.fullTime.home ?? 0}
                  </span>
                  <span className="text-lg font-bold text-muted-foreground">-</span>
                  <span className="text-[44px] font-black text-foreground leading-none tracking-tighter">
                    {match.score.fullTime.away ?? 0}
                  </span>
                </div>
              )}
              <div className="text-[11px] font-bold text-muted-foreground bg-foreground/5 px-2 py-1 rounded-md mt-2">
                {isLive ? <span className="text-red-400">{match.status}</span> : isUpcoming ? "SCHEDULED" : "FULL TIME"}
              </div>
            </div>

            {/* Away */}
            <div className="flex flex-col items-center gap-3 flex-1 w-0">
              <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg border border-border-subtle bg-muted">
                <Flag code={match.awayTeam.tla} crest={match.awayTeam.crest} className="w-full h-full object-cover" />
              </div>
              <h2 className="text-sm md:text-base font-bold text-foreground text-center truncate w-full" title={match.awayTeam.name}>
                {match.awayTeam.shortName || match.awayTeam.name}
              </h2>
            </div>
          </div>
        </div>

        {/* MATCH INFO */}
        <div className="p-5 flex flex-col gap-4">
          <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Match Information</h3>
          
          <div className="flex items-start gap-3">
            <Calendar className="w-4 h-4 text-primary mt-0.5" />
            <div>
              <div className="text-sm font-bold text-foreground">{dateFormatter.format(kickOffDate)}</div>
              <div className="text-[11px] text-muted-foreground uppercase mt-0.5">Date</div>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-blue-500 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-foreground">{timeFormatter.format(kickOffDate)} Local Time</div>
              <div className="text-[11px] text-muted-foreground uppercase mt-0.5">Kickoff</div>
            </div>
          </div>

          {match.venue && (
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-emerald-500 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-foreground">{match.venue}</div>
                <div className="text-[11px] text-muted-foreground uppercase mt-0.5">Venue</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
