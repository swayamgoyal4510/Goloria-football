import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Star, MapPin, Clock, TrendingUp } from "lucide-react";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";

export const Route = createFileRoute("/matches")({ component: MatchesPage });

const tabs = ["All", "Group Stage", "Round of 32", "Knockout"] as const;

const matches = [
  {
    group: "Group A · Matchday 1",
    home: "Mexico",
    homeCode: "MEX",
    away: "Morocco",
    awayCode: "MAR",
    date: "Thu 11 Jun · 20:00 CT",
    venue: "Estadio Azteca, Mexico City",
    kickoff: "2026-06-12T01:00:00Z",
    pred: { home: 46, draw: 30, away: 24 },
  },
  {
    group: "Group D · Matchday 1",
    home: "Argentina",
    homeCode: "ARG",
    away: "Brazil",
    awayCode: "BRA",
    date: "Fri 19 Jun · 20:00 ET",
    venue: "MetLife Stadium, New Jersey",
    kickoff: "2026-06-20T00:00:00Z",
    pred: { home: 38, draw: 28, away: 34 },
  },
  {
    group: "Group F · Matchday 1",
    home: "France",
    homeCode: "FRA",
    away: "Germany",
    awayCode: "GER",
    date: "Sat 20 Jun · 21:00 PT",
    venue: "SoFi Stadium, Los Angeles",
    kickoff: "2026-06-21T04:00:00Z",
    pred: { home: 44, draw: 27, away: 29 },
  },
  {
    group: "Group B · Matchday 1",
    home: "England",
    homeCode: "ENG",
    away: "Serbia",
    awayCode: "SRB",
    date: "Sun 21 Jun · 15:00 ET",
    venue: "Mercedes-Benz Stadium, Atlanta",
    kickoff: "2026-06-21T19:00:00Z",
    pred: { home: 62, draw: 24, away: 14 },
  },
  {
    group: "Group C · Matchday 1",
    home: "Spain",
    homeCode: "ESP",
    away: "Netherlands",
    awayCode: "NED",
    date: "Mon 22 Jun · 18:00 ET",
    venue: "BMO Field, Toronto",
    kickoff: "2026-06-22T22:00:00Z",
    pred: { home: 49, draw: 28, away: 23 },
  },
  {
    group: "Group H · Matchday 1",
    home: "Portugal",
    homeCode: "POR",
    away: "Uruguay",
    awayCode: "URU",
    date: "Wed 24 Jun · 21:00 ET",
    venue: "AT&T Stadium, Arlington",
    kickoff: "2026-06-25T01:00:00Z",
    pred: { home: 51, draw: 26, away: 23 },
  },
];

function useCountdown(target: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, new Date(target).getTime() - now);
  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor((diff % 86_400_000) / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  return { d, h, m };
}

function MatchesPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Group Stage");
  return (
    <PageShell>
      <PageHeader title="Matches" subtitle="104 matches · 16 host cities" />

      <div className="no-scrollbar mb-5 -mx-1 flex gap-2 overflow-x-auto px-1">
        {tabs.map((t) => {
          const active = t === tab;
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={
                "shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors " +
                (active
                  ? "bg-[var(--gold)] text-[var(--primary-foreground)]"
                  : "bg-[var(--card-2)] text-muted-foreground")
              }
            >
              {t}
            </button>
          );
        })}
      </div>

      <h2 className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground">
        UPCOMING FIXTURES
      </h2>

      <div className="space-y-4">
        {matches.map((m) => (
          <MatchCard key={m.group} m={m} />
        ))}
      </div>

      <button className="mt-6 w-full rounded-2xl border border-[var(--gold)]/30 py-3 text-center text-sm font-semibold text-[var(--gold)]">
        View Full Schedule
      </button>
    </PageShell>
  );
}

function MatchCard({ m }: { m: (typeof matches)[number] }) {
  const c = useCountdown(m.kickoff);
  return (
    <article className="glass-card rounded-2xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="rounded-md bg-black/30 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground">
          {m.group}
        </div>
        <Star className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="grid grid-cols-3 items-center">
        <div className="flex flex-col items-center gap-2">
          <Flag code={m.homeCode} />
          <span className="text-xs font-bold">{m.home.toUpperCase()}</span>
        </div>
        <div className="text-center">
          <div className="text-xs font-bold text-muted-foreground">VS</div>
          <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-semibold text-[var(--gold)]">
            <Clock className="h-3 w-3" />
            {c.d}d {c.h}h {c.m}m
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Flag code={m.awayCode} />
          <span className="text-xs font-bold">{m.away.toUpperCase()}</span>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/5 pt-3 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {m.date}
        </span>
        <span className="flex items-center gap-1 truncate">
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate">{m.venue}</span>
        </span>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
          <TrendingUp className="h-3 w-3 text-[var(--gold)]" />
          MATCH PREDICTION
        </div>
        <div className="flex h-2 overflow-hidden rounded-full bg-[var(--card-2)]">
          <div className="bg-[var(--gold)]" style={{ width: `${m.pred.home}%` }} />
          <div className="bg-muted-foreground/40" style={{ width: `${m.pred.draw}%` }} />
          <div className="bg-white/15" style={{ width: `${m.pred.away}%` }} />
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-muted-foreground">
          <span>
            {m.pred.home}% {m.homeCode}
          </span>
          <span>{m.pred.draw}% Draw</span>
          <span>
            {m.pred.away}% {m.awayCode}
          </span>
        </div>
      </div>
    </article>
  );
}
