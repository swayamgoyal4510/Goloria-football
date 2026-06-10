import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { computeGroupStandings } from "@/lib/local-standings";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { WC_2026_GROUPS } from "@/data/wc2026-groups";
import { CalendarDays, MapPin, Clock } from "lucide-react";
import { getMatches, type ApiMatch } from "@/lib/football.functions";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { formatKickoffShort } from "@/lib/match-display";

export const Route = createFileRoute("/fixtures")({
  component: FixturesPage,
});

function getCountdown(dateStr: string) {
  const diffMs = new Date(dateStr).getTime() - Date.now();
  if (diffMs <= 0) return "Live or Ended";

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days > 0) return `Starts in ${days} day${days > 1 ? 's' : ''}`;
  
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  if (hours > 0) return `Starts in ${hours} hour${hours > 1 ? 's' : ''}`;

  const mins = Math.floor(diffMs / (1000 * 60));
  return `Starts in ${mins} min${mins > 1 ? 's' : ''}`;
}

const STAGES = [
  "All",
  "Group Stage",
  "Round of 32",
  "Round of 16",
  "Quarter-finals",
  "Semi-finals",
  "Third-place Playoff",
  "Final",
];

function isTla(str: string) {
  return str.length === 3 && str === str.toUpperCase();
}

function FixtureCard({ match, showCountdown = false }: { match: ApiMatch, showCountdown?: boolean }) {
  const dateStr = formatKickoffShort(match.utcDate);
  const timeFormatter = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", timeZone: "UTC" });
  const timeStr = timeFormatter.format(new Date(match.utcDate));

  return (
    <div className="rounded-2xl bg-[var(--card)] border border-border-subtle p-4 mb-3 flex flex-col relative overflow-hidden">
      <div className="flex justify-between items-start mb-4">
        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-[var(--card-2)] px-2 py-1 rounded-md">
          {match.stage} {match.group ? `• ${match.group}` : ""}
        </div>
        <div className="text-right">
          <div className="text-xs font-bold text-foreground flex items-center justify-end gap-1">
            <CalendarDays className="w-3 h-3 text-muted-foreground" /> {dateStr}
          </div>
          <div className="text-[10px] text-muted-foreground flex items-center justify-end gap-1 mt-0.5">
            <Clock className="w-3 h-3" /> {timeStr}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        {/* Home */}
        <div className="flex flex-col items-center gap-2 flex-1">
          {match.homeTeam?.crest ? (
            <Flag code={match.homeTeam?.tla || ""} crest={match.homeTeam?.crest || ""} className="!w-12 !h-12 shadow-sm" />
          ) : (
            <div className="w-12 h-12 rounded-full border border-dashed border-border-subtle flex items-center justify-center bg-foreground/5 text-muted-foreground text-xs font-bold">?</div>
          )}
          <span className="text-xs font-bold text-center leading-tight min-h-[30px] flex items-center">{match.homeTeam?.name || "TBD"}</span>
        </div>

        {/* Center VS */}
        <div className="flex flex-col items-center justify-center px-4">
          <div className="text-[10px] font-bold text-muted-foreground bg-foreground/10 px-2 py-1 rounded-full mb-1">VS</div>
          {showCountdown && (
            <div className="text-[10px] font-bold text-gold text-center whitespace-nowrap bg-gold/10 px-2 py-1 rounded-md">
              {getCountdown(match.utcDate)}
            </div>
          )}
        </div>

        {/* Away */}
        <div className="flex flex-col items-center gap-2 flex-1">
          {match.awayTeam?.crest ? (
            <Flag code={match.awayTeam?.tla || ""} crest={match.awayTeam?.crest || ""} className="!w-12 !h-12 shadow-sm" />
          ) : (
             <div className="w-12 h-12 rounded-full border border-dashed border-border-subtle flex items-center justify-center bg-foreground/5 text-muted-foreground text-xs font-bold">?</div>
          )}
          <span className="text-xs font-bold text-center leading-tight min-h-[30px] flex items-center">{match.awayTeam?.name || "TBD"}</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground bg-[var(--card-2)] p-2 rounded-lg border border-border/50">
        <MapPin className="w-3 h-3 shrink-0" />
        <span className="truncate">{typeof match.venue === "string" ? match.venue : (match.venue?.name || "TBD")}</span>
      </div>
    </div>
  );
}

function FixturesPage() {
  const matchFn = useServerFn(getMatches);
  const { data, isLoading, error } = useQuery({
    queryKey: ["allFixtures"],
    queryFn: () => matchFn({ limit: 104, status: "ALL" }),
    refetchInterval: 30000,
  });

  const allMatches = data?.matches || [];

  const [activeTab, setActiveTab] = useState<"Today" | "Upcoming" | "By Group" | "All Matches">("Upcoming");
  const [filterStage, setFilterStage] = useState("All");
  const [selectedGroup, setSelectedGroup] = useState("A");

  const ITEMS_PER_PAGE = 20;
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const todayStr = new Date().toDateString();
  
  const todayMatches = useMemo(() => {
    return allMatches.filter(m => new Date(m.utcDate).toDateString() === todayStr);
  }, [allMatches, todayStr]);

  const upcomingMatches = useMemo(() => {
    return allMatches.filter(m => /SCHEDULED|TIMED|POSTPONED|CANCELED|SUSPENDED|TBD/i.test(m.status)).sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());
  }, [allMatches]);

  const allFilteredMatches = useMemo(() => {
    let matches = allMatches;
    if (filterStage !== "All") {
      if (filterStage === "Group Stage") {
        matches = matches.filter(m => m.stage?.includes("Group"));
      } else {
        matches = matches.filter(m => m.stage === filterStage);
      }
    }
    return matches.sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());
  }, [allMatches, filterStage]);

  const groupFixtures = useMemo(() => {
    if (!selectedGroup) return [];
    return allMatches
      .filter(m => m.group === `Group ${selectedGroup}`)
      .sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());
  }, [allMatches, selectedGroup]);

  const selectedGroupData = useMemo(
    () => WC_2026_GROUPS.find(g => g.id === selectedGroup),
    [selectedGroup]
  );

  const liveStandings = useMemo(() => {
    if (!selectedGroup) return [];
    return computeGroupStandings(selectedGroup, allMatches);
  }, [selectedGroup, allMatches]);

  return (
    <PageShell>
      <PageHeader title="Fixtures" showBackButton hideSeasonSelector />

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 no-scrollbar mb-6 snap-x pb-2">
        {["Today", "Upcoming", "By Group", "All Matches"].map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab as "Today" | "Upcoming" | "By Group" | "All Matches");
              setVisibleCount(ITEMS_PER_PAGE);
            }}
            className={`snap-start shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-colors ${
              activeTab === tab
                ? "bg-foreground text-background"
                : "bg-[var(--card-2)] text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex justify-center p-12">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : error ? (
        <div className="p-8 text-center text-red-500">
          Error loading matches: {String(error)}
        </div>
      ) : (
        <>
          {/* TODAY TAB */}
          {activeTab === "Today" && (
            <div className="animate-fade-in">
              {todayMatches.length > 0 ? (
                todayMatches.map(m => <FixtureCard key={m.id} match={m} />)
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center glass-card rounded-3xl border border-border-subtle p-8 mt-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <CalendarDays className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">No matches today</h3>
                  <p className="text-sm text-muted-foreground max-w-[250px] leading-relaxed">
                    The FIFA World Cup 2026 begins on June 11, 2026.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* UPCOMING TAB */}
          {activeTab === "Upcoming" && (
            <div className="animate-fade-in">
              {upcomingMatches.slice(0, 10).map((m) => (
                <FixtureCard key={m.id} match={m} showCountdown={true} />
              ))}
            </div>
          )}

          {/* BY GROUP TAB */}
          {activeTab === "By Group" && (
            <div className="animate-fade-in flex flex-col">
              {/* Group Selector */}
              <div className="flex overflow-x-auto gap-2 no-scrollbar mb-6 snap-x pb-2">
                {WC_2026_GROUPS.map((group) => (
                  <button
                    key={group.id}
                    onClick={() => setSelectedGroup(group.id)}
                    className={`snap-start shrink-0 w-12 h-12 flex items-center justify-center rounded-2xl font-black text-lg transition-colors border ${
                      selectedGroup === group.id
                        ? "bg-foreground text-background border-foreground shadow-md"
                        : "bg-[var(--card)] text-muted-foreground border-border-subtle hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    {group.id}
                  </button>
                ))}
              </div>

              {/* Selected Group Content */}
              {selectedGroupData && (
                <div className="animate-fade-in flex flex-col gap-6">
                  {/* Team list */}
                  <div className="rounded-2xl bg-[var(--card)] p-4 border border-border-subtle">
                    {selectedGroupData.teams.map((t, i) => {
                      const standing = liveStandings.find(s => s.teamId === t.id);
                      return (
                        <div key={t.id} className="flex items-center gap-3 py-2">
                           <span className="font-bold w-4">{i + 1}</span>
                           <span className="flex-1">{t.name}</span>
                           <span className="text-sm font-bold text-muted-foreground">{standing?.points ?? 0} pts</span>
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* Fixtures */}
                  <div className="flex flex-col gap-4">
                    {groupFixtures.map(m => <FixtureCard key={m.id} match={m} />)}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ALL MATCHES TAB */}
          {activeTab === "All Matches" && (
            <div className="animate-fade-in">
              <div className="flex items-center justify-between mb-4 px-1">
                <div className="text-xs font-bold text-foreground">
                   <span className="text-primary">{allMatches.length}</span> Matches
                </div>
              </div>

              <div className="flex overflow-x-auto gap-2 no-scrollbar mb-4 snap-x">
                {STAGES.map(stage => (
                  <button
                    key={stage}
                    onClick={() => {
                      setFilterStage(stage);
                      setVisibleCount(ITEMS_PER_PAGE);
                    }}
                    className={`snap-start shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border ${
                      filterStage === stage
                        ? "bg-foreground text-background border-foreground"
                        : "bg-transparent text-muted-foreground border-border-subtle hover:border-foreground/30"
                    }`}
                  >
                    {stage}
                  </button>
                ))}
              </div>

              <div className="animate-fade-in flex flex-col gap-4">
                {/* Only render the visible slice of matches */}
                <div className="flex flex-col gap-4">
                  {allFilteredMatches.slice(0, visibleCount).map(m => (
                    <FixtureCard key={m.id} match={m} />
                  ))}
                </div>
                
                {/* Show More Button */}
                {visibleCount < allFilteredMatches.length && (
                  <button
                    onClick={() => setVisibleCount(c => c + ITEMS_PER_PAGE)}
                    className="w-full py-4 mt-2 rounded-2xl bg-[var(--card)] border border-border-subtle text-sm font-bold text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Show More ({allFilteredMatches.length - visibleCount} remaining)
                  </button>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </PageShell>
  );
}
