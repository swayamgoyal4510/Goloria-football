import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Search, Star } from "lucide-react";
import { PageShell, PageHeader, Flag, LoadingBlock, ErrorBlock } from "@/components/PageShell";
import { getStandings } from "@/lib/football.functions";
import { formatGroup } from "@/lib/wc.constants";

export const Route = createFileRoute("/teams")({ component: GroupsPage });

function GroupsPage() {
  const search = useSearch({ strict: false });
  const seasonId = (search as any).season || "wc-2022";
  const [group, setGroup] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const fn = useServerFn(getStandings);
  const query = useQuery({
    queryKey: ["wc", "standings", seasonId],
    queryFn: () => fn({ data: { seasonId } }),
    staleTime: 10 * 60_000,
  });

  const groups = query.data?.groups ?? [];

  useEffect(() => {
    if (groups.length > 0 && !group) {
      setGroup(groups[0].group);
    }
  }, [groups, group]);

  const activeGroup = useMemo(
    () => groups.find((g) => g.group === group) ?? groups[0],
    [groups, group],
  );

  const filtered = useMemo(() => {
    const tbl = activeGroup?.table ?? [];
    if (!q) return tbl;
    const ql = q.toLowerCase();
    return tbl.filter((t) => t.team.name.toLowerCase().includes(ql));
  }, [activeGroup, q]);

  return (
    <PageShell>
      <PageHeader
        title="Groups"
        subtitle={query.data?.competition.name ?? "World Cup group standings"}
      />

      {groups.length > 0 && (
        <div className="no-scrollbar mb-4 -mx-1 flex gap-2 overflow-x-auto px-1">
          {groups.map((g) => {
            const isActive = g.group === (group ?? groups[0]?.group);
            return (
              <button
                key={g.group}
                onClick={() => setGroup(g.group)}
                className={
                  "shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors " +
                  (isActive
                    ? "bg-foreground text-background text-[var(--primary-foreground)]"
                    : "bg-[var(--card-2)] text-muted-foreground")
                }
              >
                {formatGroup(g.group)}
              </button>
            );
          })}
        </div>
      )}

      <div className="mb-5 flex items-center gap-2 rounded-2xl bg-[var(--card-2)] px-4 py-3">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search nations..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>

      <div className="mb-3 flex items-center gap-2">
        <Star className="h-4 w-4 text-foreground" />
        <h2 className="text-lg font-bold">
          {activeGroup ? formatGroup(activeGroup.group) : "Group Standings"}
        </h2>
      </div>

      {query.isLoading && <LoadingBlock label="Loading groups…" />}
      {query.error && <ErrorBlock message={(query.error as Error).message} />}

      {groups.length === 0 && query.data && !query.isLoading && (
        <div className="glass-card rounded-2xl p-5 text-sm text-muted-foreground">
          Group tables will appear when the World Cup group stage is available from the API.
        </div>
      )}

      <div className="space-y-3">
        {filtered.map((row) => (
          <article key={row.team.id} className="glass-card rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <div
                className={
                  "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold " +
                  (row.position <= 2
                    ? "bg-foreground text-background text-[var(--primary-foreground)]"
                    : row.position === 3
                      ? "bg-[var(--gold)]/15 text-foreground"
                      : "bg-black/30 text-muted-foreground")
                }
              >
                {row.position}
              </div>
              <Flag code={row.team.tla} crest={row.team.crest} className="!h-12 !w-12" />
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-base font-bold">{row.team.shortName}</h3>
                <p className="text-[11px] text-muted-foreground">
                  P {row.playedGames} · W {row.won} · D {row.draw} · L {row.lost}
                </p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-foreground">{row.points}</div>
                <div className="text-[10px] text-muted-foreground">PTS</div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border-subtle pt-3">
              <Stat label="GF" value={row.goalsFor} />
              <Stat label="GA" value={row.goalsAgainst} />
              <Stat
                label="GD"
                value={(row.goalDifference > 0 ? "+" : "") + row.goalDifference}
              />
            </div>

            {row.form && (
              <div className="mt-3 flex items-center justify-between border-t border-border-subtle pt-3">
                <span className="text-xs text-muted-foreground">Last 5</span>
                <div className="flex gap-1.5">
                  {row.form.split(",").slice(-5).map((f, i) => {
                    const t = f.trim();
                    return (
                      <span
                        key={i}
                        className={
                          "flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold " +
                          (t === "W"
                            ? "bg-[var(--gold)]/20 text-foreground"
                            : t === "D"
                              ? "bg-hover-strong text-muted-foreground"
                              : "bg-red-500/20 text-red-400")
                        }
                      >
                        {t}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </PageShell>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-xl bg-black/20 p-2 text-center">
      <div className="text-sm font-bold text-foreground">{value}</div>
      <div className="text-[10px] text-muted-foreground">{label}</div>
    </div>
  );
}
