import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { Search, Trophy } from "lucide-react";
import { useState } from "react";
import { NATIONAL_TEAMS, Team } from "@/lib/teams";

export const Route = createFileRoute("/teams-directory")({
  component: TeamsDirectoryPage,
});

function TeamsDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTeams = searchQuery.trim() === ""
    ? NATIONAL_TEAMS.filter(t => t.ranking).sort((a, b) => (a.ranking ?? 999) - (b.ranking ?? 999))
    : NATIONAL_TEAMS.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()));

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
                className={`flex items-center justify-between px-5 py-4 transition-colors hover:bg-hover active:bg-hover-strong ${
                  index !== filteredTeams.length - 1 ? "border-b border-border-subtle" : ""
                }`}
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-10 h-10 rounded-full overflow-hidden shadow-md border border-border-subtle bg-[#222]">
                    <Flag code={team.code} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-[16px] font-bold text-foreground block">{team.name}</span>
                    <div className="flex items-center gap-2 mt-0.5">
                      {team.ranking && (
                        <span className="text-[11px] font-semibold text-muted-foreground bg-black/30 px-1.5 py-0.5 rounded">
                          FIFA Rank: {team.ranking}
                        </span>
                      )}
                      {team.confederation && (
                        <span className="text-[11px] font-semibold text-muted-foreground">
                          {team.confederation}
                        </span>
                      )}
                    </div>
                  </div>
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
