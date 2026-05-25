import { createFileRoute } from "@tanstack/react-router";
import { Trophy, TrendingUp, Footprints, Award } from "lucide-react";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";

export const Route = createFileRoute("/stats")({ component: StatsPage });

// FIFA-style World Ranking points (representative)
const rankings = [
  { rank: 1, name: "Argentina", code: "ARG", pts: 1886, diff: "+0" },
  { rank: 2, name: "France", code: "FRA", pts: 1859, diff: "+1" },
  { rank: 3, name: "Spain", code: "ESP", pts: 1854, diff: "+2" },
  { rank: 4, name: "England", code: "ENG", pts: 1820, diff: "-1" },
  { rank: 5, name: "Brazil", code: "BRA", pts: 1776, diff: "-2" },
];

// Qualifying-cycle top scorers (representative)
const scorers = [
  { name: "Erling Haaland", country: "Norway", goals: 12 },
  { name: "Harry Kane", country: "England", goals: 10 },
  { name: "Kylian Mbappé", country: "France", goals: 9 },
  { name: "Cristiano Ronaldo", country: "Portugal", goals: 8 },
];

const assists = [
  { name: "Kevin De Bruyne", country: "Belgium", n: 9 },
  { name: "Bruno Fernandes", country: "Portugal", n: 7 },
  { name: "Lionel Messi", country: "Argentina", n: 6 },
  { name: "Jude Bellingham", country: "England", n: 5 },
];

const goldenBoot = [
  { name: "Kylian Mbappé", country: "France", code: "FRA", year: 2022, goals: 8 },
  { name: "Harry Kane", country: "England", code: "ENG", year: 2018, goals: 6 },
  { name: "James Rodríguez", country: "Colombia", code: "COL", year: 2014, goals: 6 },
  { name: "Thomas Müller", country: "Germany", code: "GER", year: 2010, goals: 5 },
];

const champs = [
  { year: 2022, winner: "Argentina", wCode: "ARG", runner: "France", rCode: "FRA" },
  { year: 2018, winner: "France", wCode: "FRA", runner: "Croatia", rCode: "CRO" },
  { year: 2014, winner: "Germany", wCode: "GER", runner: "Argentina", rCode: "ARG" },
  { year: 2010, winner: "Spain", wCode: "ESP", runner: "Netherlands", rCode: "NED" },
  { year: 2006, winner: "Italy", wCode: "ITA", runner: "France", rCode: "FRA" },
];

function StatsPage() {
  return (
    <PageShell>
      <PageHeader title="Stats" subtitle="Tournament insights & leaderboards" />

      <Section icon={<Trophy />} title="FIFA World Ranking">
        <div className="space-y-2.5">
          {rankings.map((r) => (
            <div key={r.name} className="flex items-center gap-3 rounded-xl bg-black/20 px-3 py-3">
              <span
                className={
                  "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold " +
                  (r.rank === 1
                    ? "bg-[var(--gold)] text-[var(--primary-foreground)]"
                    : "bg-[var(--gold)]/15 text-[var(--gold)]")
                }
              >
                {r.rank}
              </span>
              <Flag code={r.code} className="!h-8 !w-8 text-[10px]" />
              <span className="flex-1 font-bold">{r.name}</span>
              <div className="text-right">
                <div className="text-sm font-bold text-[var(--gold)]">{r.pts}</div>
                <div className="text-[10px] text-muted-foreground">{r.diff}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section icon={<Footprints />} title="Top Scorers · Qualifiers">
        <Leaderboard
          items={scorers.map((s) => ({
            name: s.name,
            country: s.country,
            value: `${s.goals} goals`,
          }))}
        />
      </Section>

      <Section icon={<TrendingUp />} title="Assists Leaderboard">
        <Leaderboard
          items={assists.map((a) => ({
            name: a.name,
            country: a.country,
            value: `${a.n} assists`,
          }))}
        />
      </Section>

      <Section icon={<Award />} title="Golden Boot Winners">
        <div className="space-y-2.5">
          {goldenBoot.map((g) => (
            <div key={g.year} className="flex items-center gap-3 rounded-xl bg-black/20 p-3">
              <Flag code={g.code} className="!h-10 !w-10 text-[10px]" />
              <div className="flex-1">
                <div className="text-sm font-bold">{g.name}</div>
                <div className="text-xs text-muted-foreground">{g.country}</div>
              </div>
              <div className="text-right">
                <div className="rounded-md border border-[var(--gold)]/40 px-2 py-0.5 text-xs font-bold text-[var(--gold)]">
                  {g.year}
                </div>
                <div className="mt-1 text-[10px] font-semibold text-[var(--gold)]">
                  {g.goals} goals
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section icon={<Trophy />} title="Previous Champions">
        <div className="space-y-2.5">
          {champs.map((c) => (
            <div
              key={c.year}
              className="grid grid-cols-[auto_1fr_auto_1fr] items-center gap-3 rounded-xl bg-black/20 p-3"
            >
              <span className="rounded-md border border-[var(--gold)]/40 px-2 py-0.5 text-xs font-bold text-[var(--gold)]">
                {c.year}
              </span>
              <div className="flex items-center gap-2">
                <Flag code={c.wCode} className="!h-7 !w-7 text-[10px]" />
                <div>
                  <div className="text-xs font-bold leading-tight">{c.winner}</div>
                  <div className="text-[10px] text-muted-foreground">Champion</div>
                </div>
              </div>
              <Trophy className="h-4 w-4 text-[var(--gold)]" />
              <div className="flex items-center gap-2">
                <Flag code={c.rCode} className="!h-7 !w-7 text-[10px]" />
                <div>
                  <div className="text-xs font-bold leading-tight">{c.runner}</div>
                  <div className="text-[10px] text-muted-foreground">Runner-up</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section icon={<TrendingUp />} title="Tournament Format">
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex justify-between">
            <span>Teams</span>
            <span className="font-semibold text-foreground">48</span>
          </li>
          <li className="flex justify-between">
            <span>Groups</span>
            <span className="font-semibold text-foreground">12 × 4</span>
          </li>
          <li className="flex justify-between">
            <span>Total matches</span>
            <span className="font-semibold text-foreground">104</span>
          </li>
          <li className="flex justify-between">
            <span>Host cities</span>
            <span className="font-semibold text-foreground">16 · 3 nations</span>
          </li>
          <li className="flex justify-between">
            <span>Final</span>
            <span className="font-semibold text-foreground">19 Jul · MetLife</span>
          </li>
        </ul>
      </Section>
    </PageShell>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="glass-card mb-5 rounded-2xl p-4">
      <div className="mb-4 flex items-center gap-2">
        <span className="text-[var(--gold)] [&>svg]:h-5 [&>svg]:w-5">{icon}</span>
        <h2 className="text-base font-bold text-[var(--gold)]">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Leaderboard({
  items,
}: {
  items: { name: string; country: string; value: string }[];
}) {
  return (
    <div className="space-y-2.5">
      {items.map((it, i) => (
        <div key={it.name} className="flex items-center gap-3 rounded-xl bg-black/20 p-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--gold)]/15 text-xs font-bold text-[var(--gold)]">
            {i + 1}
          </span>
          <div className="flex-1">
            <div className="text-sm font-bold">{it.name}</div>
            <div className="text-xs text-muted-foreground">{it.country}</div>
          </div>
          <div className="text-sm font-bold text-[var(--gold)]">{it.value}</div>
        </div>
      ))}
    </div>
  );
}
