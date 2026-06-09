import { createFileRoute, redirect } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { PageShell, PageHeader, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import { getKnockoutBracket } from "@/lib/football.functions";
import { ENABLE_KNOCKOUT } from "@/lib/feature-flags";
import { BracketTree } from "@/components/BracketTree";
import { BracketTree as BracketTreeType } from "@/lib/bracket-progression";

export const Route = createFileRoute("/bracket")({ 
  beforeLoad: () => {
    if (!ENABLE_KNOCKOUT) {
      throw redirect({ to: "/" });
    }
  },
  component: BracketPage 
});

function BracketPage() {
  const fn = useServerFn(getKnockoutBracket);
  const q = useQuery({
    queryKey: ["wc", "knockout", "wc-2026"],
    queryFn: () => fn(),
    staleTime: 5 * 60_000,
  });

  return (
    <PageShell>
      <PageHeader title="Knockout" subtitle="World Cup 2026 · Bracket" showBackButton hideSeasonSelector />

      {q.isLoading && <LoadingBlock label="Loading bracket…" />}
      {q.error && (
        <ErrorBlock
          message={
            (q.error as Error).message.includes("429") ||
            (q.error as Error).message.toLowerCase().includes("rate limit")
              ? "Live updates are currently paused. Please refresh in a minute."
              : (q.error as Error).message
          }
        />
      )}

      {q.data && (
        <div className="mt-6">
          <BracketTree tree={q.data as BracketTreeType} />
        </div>
      )}
    </PageShell>
  );
}
