import { createFileRoute, useParams } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/journey/$year")({
  component: JourneyDetailPlaceholder,
});

function JourneyDetailPlaceholder() {
  const { year } = Route.useParams();

  return (
    <PageShell>
      <PageHeader title={`${year} Journey`} subtitle="Coming Soon" hideSeasonSelector />
      <div className="glass-card flex flex-col items-center justify-center rounded-3xl p-10 text-center min-h-[50vh]">
        <h2 className="text-2xl font-bold text-foreground mb-3">Detailed tournament breakdown coming soon.</h2>
        <p className="text-muted-foreground text-sm">
          We are currently building out the immersive experience for the {year} World Cup.
        </p>
      </div>
    </PageShell>
  );
}
