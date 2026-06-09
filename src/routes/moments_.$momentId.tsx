import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/moments_/$momentId")({
  component: MomentDetail,
});

function MomentDetail() {
  const { momentId } = Route.useParams();

  return (
    <PageShell>
      <PageHeader title="Defining Moment" subtitle={`Viewing details for ${momentId.replace(/-/g, ' ')}`} showBackButton hideSeasonSelector />
      <div className="flex flex-col items-center justify-center py-24 text-center px-4">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gold/10 text-gold ring-1 ring-gold/30">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        </div>
        <h2 className="text-3xl font-black tracking-tight text-foreground mb-3">Coming July 2026</h2>
        <p className="text-muted-foreground text-sm max-w-sm leading-relaxed mb-8">
          The full interactive documentary and statistical breakdown for <strong className="text-foreground capitalize">{momentId.replace(/-/g, ' ')}</strong> is currently in production.
        </p>
        <div className="flex gap-4">
          <div className="flex flex-col items-center justify-center rounded-2xl bg-[var(--card)] border border-border-subtle p-4 w-20 shadow-sm">
            <span className="text-2xl font-bold text-foreground mb-1">400</span>
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Days</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl bg-[var(--card)] border border-border-subtle p-4 w-20 shadow-sm">
            <span className="text-2xl font-bold text-foreground mb-1">12</span>
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Hours</span>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
