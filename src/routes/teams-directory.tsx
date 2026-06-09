import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { Search, Trophy, Star } from "lucide-react";
import { useState, useMemo } from "react";
import { NATIONAL_TEAMS, Team } from "@/lib/teams";
import fifaRankings from "@/data/fifa-rankings.json";
import { useLocalStorage } from "@/lib/useLocalStorage";

export const Route = createFileRoute("/teams-directory")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      favorites: search.favorites === 'true' || search.favorites === true,
    };
  },
  component: TeamsDirectoryPage,
});

function TeamsDirectoryPage() {
  const search = useSearch({ from: "/teams-directory" });
  const showFavorites = search.favorites;
  const [favouriteTeams] = useLocalStorage<string[]>("favourite-teams", []);

  const [searchQuery, setSearchQuery] = useState("");
  const [displayLimit, setDisplayLimit] = useState(30);

  // Merge teams.ts with fifa-rankings.json
  const teamsWithRankings = useMemo(() => 
    NATIONAL_TEAMS.map(team => {
      const liveRank = fifaRankings.find((r: any) => r.code === team.code);
      return {
        ...team,
        ranking: liveRank?.rankingPosition ?? liveRank?.rank ?? team.ranking,
        rankingPoints: liveRank?.rankingPoints ?? liveRank?.points,
        rankingLastUpdated: liveRank?.lastUpdated,
      };
    }).sort((a, b) => (a.ranking ?? 999) - (b.ranking ?? 999)),
  []);

  const filteredTeams = useMemo(() => {
    let result = teamsWithRankings;
    if (showFavorites) {
      result = result.filter(t => favouriteTeams.includes(t.id));
    }
    return searchQuery.trim() === ""
      ? result
      : result.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [teamsWithRankings, searchQuery, showFavorites, favouriteTeams]);

  return (
    <PageShell>
      <PageHeader 
        title={showFavorites ? "Favourite Teams" : "Teams Directory"} 
        subtitle={showFavorites ? "Your followed national teams" : "All national teams"} 
        showBackButton 
        hideSeasonSelector 
      />
      
      <div className="pb-2">
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-muted-foreground" />
          </div>
          <input
            type="text"
            className="w-full bg-card border border-border-subtle rounded-2xl py-3.5 pl-12 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all"
            placeholder="Search nations..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setDisplayLimit(30);
            }}
          />
        </div>

        <div className="bg-[var(--card)] rounded-3xl overflow-hidden border border-border-subtle">
          {filteredTeams.length > 0 ? (
            filteredTeams.slice(0, displayLimit).map((team, index, visibleTeams) => (
              <Link 
                key={team.id}
                to="/teams/$teamId"
                params={{ teamId: team.id }}
                className={`flex items-center justify-between px-5 py-3 transition-colors hover:bg-hover active:bg-hover-strong ${
                  index !== visibleTeams.length - 1 ? "border-b border-border-subtle" : ""
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full overflow-hidden shadow-sm border border-border-subtle bg-muted shrink-0">
                    <Flag code={team.code} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-[16px] font-bold text-foreground">{team.name}</span>
                </div>
                
                <div className="flex flex-col items-end justify-center">
                  <span className="text-[13px] font-bold text-muted-foreground">
                    {team.ranking ? `#${team.ranking}` : "Unranked"}
                  </span>
                  {team.rankingPoints && (
                    <span className="text-[11px] text-foreground font-medium mt-0.5">
                      {team.rankingPoints} pts
                    </span>
                  )}
                </div>
              </Link>
            ))
          ) : showFavorites && searchQuery.trim() === "" ? (
            <div className="py-16 text-center flex flex-col items-center px-6">
              <Star className="h-12 w-12 text-muted-foreground/30 mb-4" />
              <div className="text-foreground text-lg font-bold mb-2">No favourite teams yet</div>
              <div className="text-muted-foreground text-sm font-medium">
                You haven't added any teams to your favourites. Head back and explore all teams to add some!
              </div>
            </div>
          ) : (
            <div className="py-12 text-center flex flex-col items-center">
              <Trophy className="h-10 w-10 text-muted-foreground/30 mb-3" />
              <div className="text-muted-foreground text-sm font-medium">
                No nations found matching "{searchQuery}"
              </div>
            </div>
          )}
        </div>

        {filteredTeams.length > 0 && (
          <div className="mt-5 flex flex-col items-center justify-center gap-3 pb-2">
            {displayLimit < filteredTeams.length ? (
              <>
                <span className="text-xs font-semibold text-muted-foreground tracking-wide">
                  Showing {displayLimit} of {filteredTeams.length} teams
                </span>
                <button
                  onClick={() => setDisplayLimit((prev) => prev + 30)}
                  className="w-full rounded-2xl bg-[var(--card)] border border-border-subtle px-5 py-3.5 text-[14px] font-bold text-foreground transition-colors hover:bg-hover active:bg-hover-strong shadow-sm"
                >
                  Load More Teams
                </button>
              </>
            ) : (
              <span className="text-xs font-semibold text-muted-foreground tracking-wide py-2">
                All {filteredTeams.length} teams loaded
              </span>
            )}
          </div>
        )}
      </div>
    </PageShell>
  );
}
