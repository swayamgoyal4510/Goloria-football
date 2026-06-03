import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { Search, Star } from "lucide-react";
import { useState } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { NATIONAL_TEAMS } from "@/lib/teams";

export const Route = createFileRoute("/teams-directory")({
  component: TeamsDirectoryPage,
});

function TeamsDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useLocalStorage<string[]>("favourite-teams", []);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const filteredTeams = searchQuery.trim() === ""
    ? NATIONAL_TEAMS.filter(t => t.isMajor)
    : NATIONAL_TEAMS.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <PageShell>
      <PageHeader title="Teams Directory" subtitle="All national teams" backTo="/favourite-teams" hideSeasonSelector />
      
      <div className="py-2">
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-muted-foreground" />
          </div>
          <input
            type="text"
            className="w-full bg-card border border-border-subtle rounded-2xl py-3.5 pl-12 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all"
            placeholder="Search teams..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="bg-card rounded-3xl overflow-hidden border border-border-subtle">
          {filteredTeams.length > 0 ? (
            filteredTeams.map((team, index) => (
              <div 
                key={team.id}
                className={`flex items-center justify-between px-4 py-3.5 transition-colors hover:bg-hover ${
                  index !== filteredTeams.length - 1 ? "border-b border-border-subtle" : ""
                }`}
              >
                <div className="flex items-center gap-4 cursor-pointer flex-1">
                  <Flag code={team.code} />
                  <span className="text-[15px] font-bold text-foreground">{team.name}</span>
                </div>
                <button 
                  onClick={() => toggleFavorite(team.id)}
                  className="p-2 rounded-full hover:bg-hover-strong active:scale-95 transition-all"
                  aria-label={favorites.includes(team.id) ? "Remove from favorites" : "Add to favorites"}
                >
                  <Star 
                    className={`w-5 h-5 transition-colors ${
                      favorites.includes(team.id) ? "fill-foreground text-foreground" : "text-muted-foreground"
                    }`} 
                  />
                </button>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-muted-foreground text-sm">
              No teams found matching "{searchQuery}"
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
