import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Star } from "lucide-react";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";

export const Route = createFileRoute("/teams")({ component: TeamsPage });

type Team = {
  name: string;
  code: string;
  rank: number;
  group: string;
  keyPlayer: { num: number; name: string };
  value: string;
  form: ("W" | "D" | "L")[];
};

const teams: Team[] = [
  {
    name: "Brazil",
    code: "BR",
    rank: 3,
    group: "A",
    keyPlayer: { num: 7, name: "Vinícius Jr." },
    value: "€850M",
    form: ["W", "W", "D", "W", "W"],
  },
  {
    name: "Argentina",
    code: "AR",
    rank: 1,
    group: "A",
    keyPlayer: { num: 10, name: "Messi" },
    value: "€780M",
    form: ["W", "W", "W", "L", "W"],
  },
  {
    name: "France",
    code: "FR",
    rank: 2,
    group: "B",
    keyPlayer: { num: 10, name: "Mbappé" },
    value: "€1.05B",
    form: ["W", "W", "W", "D", "W"],
  },
  {
    name: "England",
    code: "EN",
    rank: 4,
    group: "C",
    keyPlayer: { num: 9, name: "Kane" },
    value: "€1.12B",
    form: ["W", "D", "W", "W", "L"],
  },
  {
    name: "Spain",
    code: "ES",
    rank: 5,
    group: "D",
    keyPlayer: { num: 17, name: "Yamal" },
    value: "€920M",
    form: ["W", "W", "W", "W", "D"],
  },
];

function TeamsPage() {
  const [q, setQ] = useState("");
  const filtered = teams.filter((t) => t.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <PageShell>
      <PageHeader title="Teams" subtitle="32 National Teams Competing" />

      <div className="mb-5 flex items-center gap-2 rounded-2xl bg-[var(--card-2)] px-4 py-3">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search teams..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>

      <div className="mb-3 flex items-center gap-2">
        <Star className="h-4 w-4 text-[var(--gold)]" />
        <h2 className="text-lg font-bold">Top Ranked</h2>
      </div>

      <div className="space-y-4">
        {filtered.map((t) => (
          <TeamCard key={t.name} t={t} />
        ))}
      </div>
    </PageShell>
  );
}

function TeamCard({ t }: { t: Team }) {
  return (
    <article className="glass-card rounded-2xl p-4">
      <div className="flex items-start gap-3">
        <div className="relative">
          <Flag code={t.code} className="!h-14 !w-14 text-sm" />
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--gold)] text-[10px] text-[var(--primary-foreground)]">
            <Star className="h-3 w-3 fill-current" />
          </span>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold">{t.name}</h3>
          <p className="text-xs text-muted-foreground">
            FIFA Rank: {t.rank} · Group {t.group}
          </p>
        </div>
        <div className="rounded-xl bg-black/30 px-3 py-2 text-base font-bold text-[var(--gold)]">
          #{t.rank}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-black/20 p-3">
          <div className="text-[11px] text-muted-foreground">Key Player</div>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--gold)] text-[11px] font-bold text-[var(--primary-foreground)]">
              {t.keyPlayer.num}
            </span>
            <span className="text-sm font-bold">{t.keyPlayer.name}</span>
          </div>
        </div>
        <div className="rounded-xl bg-black/20 p-3">
          <div className="text-[11px] text-muted-foreground">Squad Value</div>
          <div className="mt-1.5 text-base font-bold text-[var(--gold)]">{t.value}</div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3">
        <span className="text-xs text-muted-foreground">Recent Form</span>
        <div className="flex gap-1.5">
          {t.form.map((f, i) => (
            <span
              key={i}
              className={
                "flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold " +
                (f === "W"
                  ? "bg-[var(--gold)]/20 text-[var(--gold)]"
                  : f === "D"
                    ? "bg-white/10 text-muted-foreground"
                    : "bg-red-500/20 text-red-400")
              }
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
