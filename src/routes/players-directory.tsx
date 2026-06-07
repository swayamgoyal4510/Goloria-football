import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Search, Star } from "lucide-react";
import { useState, useMemo } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { PLAYERS } from "@/lib/players";
import { PlayerAvatar } from "@/components/PlayerAvatar";

export const Route = createFileRoute("/players-directory")({
  component: PlayersDirectoryPage,
});

function PlayersDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useLocalStorage<string[]>("favourite-players", []);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const filteredPlayers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PLAYERS.filter(p => p.isMajor);
    return PLAYERS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <PageShell>
      <PageHeader title="Players Directory" subtitle="Discover top athletes" showBackButton hideSeasonSelector />
      
      <div className="py-2">
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-muted-foreground" />
          </div>
          <input
            type="text"
            className="w-full bg-card border border-border-subtle rounded-2xl py-3.5 pl-12 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all"
            placeholder="Search players or teams..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="bg-card rounded-3xl overflow-hidden border border-border-subtle">
          {filteredPlayers.length > 0 ? (
            filteredPlayers.map((player, index) => (
              <div 
                key={player.id}
                className={`flex items-center justify-between px-4 py-3.5 transition-colors hover:bg-hover ${
                  index !== filteredPlayers.length - 1 ? "border-b border-border-subtle" : ""
                }`}
              >
                <Link 
                  to="/player/$playerId"
                  params={{ playerId: player.id }}
                  className="flex items-center gap-4 cursor-pointer flex-1"
                >
                  <PlayerAvatar name={player.name} image={player.image} />
                  <div>
                    <span className="text-[15px] font-bold text-foreground block">{player.name}</span>
                    <span className="text-xs text-muted-foreground block">{player.position} • {player.country}</span>
                  </div>
                </Link>
                <button 
                  onClick={() => toggleFavorite(player.id)}
                  className="p-2 rounded-full hover:bg-hover-strong active:scale-95 transition-all"
                  aria-label={favorites.includes(player.id) ? "Remove from favorites" : "Add to favorites"}
                >
                  <Star 
                    className={`w-5 h-5 transition-colors ${
                      favorites.includes(player.id) ? "fill-foreground text-foreground" : "text-muted-foreground"
                    }`} 
                  />
                </button>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-muted-foreground text-sm">
              No players found matching "{searchQuery}"
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}

