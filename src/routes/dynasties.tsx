import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/dynasties")({
  component: DynastiesPage,
});

function DynastiesPage() {
  return (
    <PageShell>
      <PageHeader title="World Cup Dynasties" subtitle="The legendary teams that ruled eras" />
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-4xl mb-4">👑</div>
        <h2 className="text-xl font-bold text-white mb-2">Content Coming Soon</h2>
        <p className="text-muted-foreground text-sm max-w-xs">
          Explore the greatest eras of dominance from Brazil, Germany, Italy, and more.
        </p>
      </div>
    </PageShell>
  );
}
