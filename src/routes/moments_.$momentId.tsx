import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/moments_/$momentId")({
  component: MomentDetail,
});

function MomentDetail() {
  const { momentId } = Route.useParams();

  return (
    <PageShell>
      <PageHeader title="Defining Moment" subtitle={`Viewing details for ${momentId.replace(/-/g, ' ')}`} showBackButton />
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-4xl mb-4">📸</div>
        <h2 className="text-xl font-bold text-foreground mb-2">Content Coming Soon</h2>
        <p className="text-muted-foreground text-sm max-w-xs">
          The full interactive documentary for this moment is currently in production.
        </p>
      </div>
    </PageShell>
  );
}
