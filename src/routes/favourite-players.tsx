import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { Users, Search, ChevronRight } from "lucide-react";
import { PLAYERS } from "@/lib/players";
import { PlayerAvatar } from "@/components/PlayerAvatar";

export const Route = createFileRoute("/favourite-players")({
  component: FavouritePlayersPage,
});

function FavouritePlayersPage() {
  const [favouritePlayers] = useLocalStorage<string[]>("favourite-players", []);
  const navigate = useNavigate();

  const savedPlayers = PLAYERS.filter(p => favouritePlayers.includes(p.id));

  return (
    <PageShell>
      <PageHeader title="Favourite Players" subtitle="Your followed athletes" showBackButton hideSeasonSelector />
      
      {favouritePlayers.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
          <div className="w-20 h-20 rounded-full bg-hover flex items-center justify-center mb-6">
            <Users className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">No favourite players yet</h2>
          <p className="text-[15px] text-muted-foreground max-w-[280px] mb-8 leading-relaxed">
            Add players to your favourites to quickly access their records and achievements.
          </p>
          <button 
            onClick={() => navigate({ to: "/players-directory" })}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold text-sm transition-transform active:scale-95"
          >
            <Search className="w-4 h-4" />
            Discover Players
          </button>
        </div>
      ) : (
        <div className="py-4">
          <div className="bg-card rounded-3xl overflow-hidden border border-border-subtle">
            {savedPlayers.map((player, index) => (
              <Link
                key={player.id}
                to="/player/$playerId"
                params={{ playerId: player.id }}
                className={`flex items-center px-4 py-3.5 transition-colors hover:bg-hover cursor-pointer block ${
                  index !== savedPlayers.length - 1 ? "border-b border-border-subtle" : ""
                }`}
              >
                <div className="mr-4">
                  <PlayerAvatar name={player.name} image={player.image} />
                </div>
                <div className="flex-1">
                  <span className="text-[15px] font-bold text-foreground block">{player.name}</span>
                  <span className="text-xs text-muted-foreground block">{player.position} • {player.country}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
              </Link>
            ))}
          </div>

          <button 
            onClick={() => navigate({ to: "/players-directory" })}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-hover hover:bg-hover-strong text-foreground py-3.5 rounded-xl font-bold text-sm transition-colors"
          >
            <Search className="w-4 h-4" />
            Discover More Players
          </button>
        </div>
      )}
    </PageShell>
  );
}

