import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/exclusive")({
  component: ExclusivePage,
});

function ExclusivePage() {
  return (
    <PageShell>
      <PageHeader title="Exclusive" hideSeasonSelector />
      <div className="flex h-[60vh] flex-col items-center justify-center text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/20 text-gold">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">Premium access</h2>
        <p className="mt-2 text-sm text-muted-foreground">Coming soon in Phase 2.</p>
      </div>
    </PageShell>
  );
}
