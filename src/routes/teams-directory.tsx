import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { Search, Trophy } from "lucide-react";
import { useState } from "react";
import { NATIONAL_TEAMS, Team } from "@/lib/teams";
import fifaRankings from "@/data/fifa-rankings.json";

export const Route = createFileRoute("/teams-directory")({
  component: TeamsDirectoryPage,
});

function TeamsDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Merge teams.ts with fifa-rankings.json
  const teamsWithRankings = NATIONAL_TEAMS.map(team => {
    const liveRank = fifaRankings.find((r: any) => r.code === team.code);
    return {
      ...team,
      ranking: liveRank?.rankingPosition ?? team.ranking,
      rankingPoints: liveRank?.rankingPoints,
      rankingLastUpdated: liveRank?.lastUpdated,
    };
  });

  const filteredTeams = searchQuery.trim() === ""
    ? teamsWithRankings.sort((a, b) => (a.ranking ?? 999) - (b.ranking ?? 999))
    : teamsWithRankings.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <PageShell>
      <PageHeader title="Teams Directory" subtitle="All national teams" showBackButton hideSeasonSelector />
      
      <div className="py-2">
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-muted-foreground" />
          </div>
          <input
            type="text"
            className="w-full bg-card border border-border-subtle rounded-2xl py-3.5 pl-12 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all"
            placeholder="Search nations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="bg-[var(--card)] rounded-3xl overflow-hidden border border-border-subtle">
          {filteredTeams.length > 0 ? (
            filteredTeams.map((team, index) => (
              <Link 
                key={team.id}
                to="/teams/$teamId"
                params={{ teamId: team.id }}
                className={`flex items-center gap-4 px-5 py-4 transition-colors hover:bg-hover active:bg-hover-strong ${
                  index !== filteredTeams.length - 1 ? "border-b border-border-subtle" : ""
                }`}
              >
                <div className="w-12 h-12 rounded-full overflow-hidden shadow-md border border-border-subtle bg-[#222] shrink-0">
                  <Flag code={team.code} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-[16px] font-bold text-foreground mb-1">{team.name}</span>
                  <span className="text-[13px] font-semibold text-muted-foreground">
                    {team.ranking ? `Rank #${team.ranking}` : "Unranked"}
                  </span>
                  {team.rankingPoints && (
                    <span className="text-[12px] text-gold/90 font-medium mt-0.5">
                      {team.rankingPoints} pts
                    </span>
                  )}
                </div>
              </Link>
            ))
          ) : (
            <div className="py-12 text-center flex flex-col items-center">
              <Trophy className="h-10 w-10 text-muted-foreground/30 mb-3" />
              <div className="text-muted-foreground text-sm font-medium">
                No nations found matching "{searchQuery}"
              </div>
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
