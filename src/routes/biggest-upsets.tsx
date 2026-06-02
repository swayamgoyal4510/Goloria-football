import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/biggest-upsets")({
  component: BiggestUpsetsPage,
});

function BiggestUpsetsPage() {
  return (
    <PageShell>
      <PageHeader title="Biggest Upsets" subtitle="The most shocking moments in World Cup history" />
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-4xl mb-4">😲</div>
        <h2 className="text-xl font-bold text-white mb-2">Content Coming Soon</h2>
        <p className="text-muted-foreground text-sm max-w-xs">
          We are curating the most unexpected and thrilling upsets in tournament history.
        </p>
      </div>
    </PageShell>
  );
}
