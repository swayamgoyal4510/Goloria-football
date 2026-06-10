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
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--card)] border border-border-subtle text-muted-foreground shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>
        </div>
        <h2 className="text-3xl font-black tracking-tight text-foreground mb-3">Coming Very Soon</h2>
        <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
          The full interactive documentary and statistical breakdown for this defining moment is currently being prepared.
        </p>
      </div>
    </PageShell>
  );
}
