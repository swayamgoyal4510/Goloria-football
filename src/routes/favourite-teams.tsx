import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { Shield, Search } from "lucide-react";

export const Route = createFileRoute("/favourite-teams")({
  component: FavouriteTeamsPage,
});

function FavouriteTeamsPage() {
  const [favouriteTeams] = useLocalStorage<string[]>("favourite-teams", []);
  const navigate = useNavigate();

  return (
    <PageShell>
      <PageHeader title="Favourite Teams" subtitle="Your followed national teams" />
      
      {favouriteTeams.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
          <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
            <Shield className="w-10 h-10 text-white/20" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">No favourite teams yet</h2>
          <p className="text-[15px] text-muted-foreground max-w-[280px] mb-8 leading-relaxed">
            Start following your favourite national teams to track their World Cup journey.
          </p>
          <button 
            onClick={() => navigate({ to: "/teams" })}
            className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold text-sm transition-transform active:scale-95"
          >
            <Search className="w-4 h-4" />
            Discover Teams
          </button>
        </div>
      ) : (
        <div className="py-4">
          {/* This will be populated when actual favourite selection is implemented */}
          <div className="text-center text-muted-foreground text-sm">
            You have {favouriteTeams.length} favourite teams. List coming soon.
          </div>
        </div>
      )}
    </PageShell>
  );
}
