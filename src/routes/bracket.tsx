import { createFileRoute, useSearch, redirect } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { Clock, Trophy } from "lucide-react";
import { PageShell, PageHeader, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import { getKnockoutBracket } from "@/lib/football.functions";
import { formatKickoff, MatchMetaLine, MatchTeamsRow } from "@/lib/match-display";
import { formatStage } from "@/lib/wc.constants";
import { ENABLE_KNOCKOUT } from "@/lib/feature-flags";

export const Route = createFileRoute("/bracket")({ 
  beforeLoad: () => {
    if (!ENABLE_KNOCKOUT) {
      throw redirect({ to: "/" });
    }
  },
  component: BracketPage 
});

function BracketPage() {
  const search = useSearch({ strict: false });
  const seasonId = (search as any).season || "wc-2022";
  const fn = useServerFn(getKnockoutBracket);
  const q = useQuery({
    queryKey: ["wc", "knockout", seasonId],
    queryFn: () => fn({ data: { seasonId } }),
    staleTime: 5 * 60_000,
  });

  return (
    <PageShell>
      <PageHeader title="Knockout" subtitle="World Cup · Bracket" showBackButton />

      {q.isLoading && <LoadingBlock label="Loading bracket…" />}
      {q.error && <ErrorBlock message={(q.error as Error).message} />}

      {q.data && q.data.stages.length === 0 && !q.isLoading && (
        <div className="glass-card rounded-2xl p-5 text-sm text-muted-foreground">
          Knockout fixtures appear here once the round of 16 is scheduled. Group stage matches
          are under Matches and Groups.
        </div>
      )}

      <div className="space-y-6">
        {q.data?.stages.map((stage) => {
          const round = q.data!.byStage[stage] ?? [];
          return (
            <section key={stage}>
              <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
                <Trophy className="h-4 w-4" />
                {formatStage(stage)}
              </h2>
              <div className="space-y-3">
                {round.map((m) => (
                  <article key={m.id} className="glass-card rounded-2xl p-4">
                    <MatchTeamsRow m={m} />
                    <div className="mt-3 flex items-center justify-between border-t border-border-subtle pt-3 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatKickoff(m.utcDate)}
                      </span>
                      <span>
                        <MatchMetaLine m={m} />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
