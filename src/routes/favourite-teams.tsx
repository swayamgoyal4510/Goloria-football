import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { Shield, Search, ChevronRight } from "lucide-react";
import { NATIONAL_TEAMS } from "@/lib/teams";

export const Route = createFileRoute("/favourite-teams")({
  component: FavouriteTeamsPage,
});

function FavouriteTeamsPage() {
  const [favouriteTeams] = useLocalStorage<string[]>("favourite-teams", []);
  const navigate = useNavigate();

  const savedTeams = NATIONAL_TEAMS.filter(t => favouriteTeams.includes(t.id));

  return (
    <PageShell>
      <PageHeader title="Favourite Teams" subtitle="Your followed national teams" showBackButton hideSeasonSelector />
      
      {favouriteTeams.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
          <div className="w-20 h-20 rounded-full bg-hover flex items-center justify-center mb-6">
            <Shield className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">No favourite teams yet</h2>
          <p className="text-[15px] text-muted-foreground max-w-[280px] mb-8 leading-relaxed">
            Follow your favourite national teams to track their World Cup journey.
          </p>
          <button 
            onClick={() => navigate({ to: "/teams-directory" })}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold text-sm transition-transform active:scale-95"
          >
            <Search className="w-4 h-4" />
            Discover Teams
          </button>
        </div>
      ) : (
        <div className="py-4">
          <div className="bg-card rounded-3xl overflow-hidden border border-border-subtle">
            {savedTeams.map((team, index) => (
              <div
                key={team.id}
                className={`flex items-center px-4 py-3.5 transition-colors hover:bg-hover cursor-pointer ${
                  index !== savedTeams.length - 1 ? "border-b border-border-subtle" : ""
                }`}
                onClick={() => { /* Future: Navigate to team profile */ }}
              >
                <div className="mr-4">
                  <Flag code={team.code} />
                </div>
                <div className="flex-1">
                  <span className="text-[15px] font-bold text-foreground">{team.name}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
              </div>
            ))}
          </div>
          
          <button 
            onClick={() => navigate({ to: "/teams-directory" })}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-hover hover:bg-hover-strong text-foreground py-3.5 rounded-xl font-bold text-sm transition-colors"
          >
            <Search className="w-4 h-4" />
            Discover More Teams
          </button>
        </div>
      )}
    </PageShell>
  );
}

