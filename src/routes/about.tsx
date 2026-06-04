import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Globe, Heart } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell>
      <PageHeader title="About" subtitle="Information about the app" showBackButton hideSeasonSelector />
      
      <div className="py-8 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 rounded-[24px] bg-foreground/5 flex items-center justify-center mb-6">
          <Globe className="w-10 h-10 text-foreground" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Goloria</h2>
        <p className="text-sm text-muted-foreground mb-6">Version 1.0.0</p>
        
        <p className="text-[15px] text-muted-foreground max-w-[280px] leading-relaxed mb-12">
          Your premium destination for tracking the 2026 World Cup. Follow teams, players, and explore the history of football.
        </p>

        <section className="w-full text-left">
          <h3 className="mb-2.5 px-4 text-[13px] font-bold text-muted-foreground uppercase tracking-wider">Credits</h3>
          <div className="bg-card rounded-3xl overflow-hidden border border-border-subtle p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-hover flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-foreground">Built for fans</h4>
                <p className="text-[11px] text-muted-foreground mt-0.5">Designed with passion for the beautiful game.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

