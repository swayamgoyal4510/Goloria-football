import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { ChevronRight, Trophy, Star, Medal, Zap, Radio, Users, CalendarDays, Grid, BarChart, Crown } from "lucide-react";
import { PageShell, Flag } from "@/components/PageShell";
import {
  getLiveMatches,
  getHeroMatch,
  getTournamentOverview,
} from "@/lib/football.functions";
import { formatKickoff, MatchTeamsRow, MatchMetaLine } from "@/lib/match-display";
import { LIVE_MODE, ENABLE_LIVE } from "@/lib/feature-flags";
import { HeroMatchCard } from "@/components/HeroMatchCard";

export const Route = createFileRoute("/")({ component: Home });

const FEATURED_CUPS = [
  { id: "wc-2022", year: "2022", host: "Qatar", image: "/images/historic/wc_2022.webp" },
  { id: "wc-2018", year: "2018", host: "Russia", image: "/images/historic/wc_2018.jpg" },
  { id: "wc-2014", year: "2014", host: "Brazil", image: "/images/historic/wc_2014.jpg" },
  { id: "wc-2010", year: "2010", host: "South Africa", image: "/images/historic/wc_2010.jpg" },
  { id: "wc-2006", year: "2006", host: "Germany", image: "/images/historic/wc_2006.jpg" },
];

function Home() {
  const seasonId = "wc-2026";

  const liveFn = useServerFn(getLiveMatches);
  const heroMatchFn = useServerFn(getHeroMatch);

  const heroQ = useQuery({
    queryKey: ["wc", "hero", seasonId],
    queryFn: () => heroMatchFn({ data: { seasonId } }),
    staleTime: 60_000,
    // only refetch dynamically if we know it's a live match to save API hits
    refetchInterval: (q) => (q.state.data?.type === "live" ? 60_000 : false),
  });

  const liveQ = useQuery({
    queryKey: ["wc", "live", seasonId],
    queryFn: () => liveFn({ data: { limit: 20, seasonId } }),
    staleTime: 60_000,
    refetchInterval: LIVE_MODE ? 60_000 : false,
    enabled: LIVE_MODE && ENABLE_LIVE,
  });

  const live = liveQ.data?.matches ?? [];
  const heroData = heroQ.data;

  return (
    <PageShell>
      {/* 1. HEADER */}
      <div className="mb-4">
        <h1 className="text-[26px] tracking-tight font-bold text-foreground">FIFA World Cup</h1>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          The Ultimate Football Celebration
        </p>
      </div>

      {/* 2. LIVE MATCH CENTER HERO */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-[15px] font-black text-foreground tracking-wide flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" /> Match Center
          </h2>
        </div>
        <HeroMatchCard match={heroData?.match ?? null} type={heroData?.type ?? null} isLoading={heroQ.isLoading} />
      </div>

      {/* 3. QUICK ACCESS (Replaced exact requested items) */}
      <section className="mb-4">
        <h3 className="mb-4 text-[15px] font-bold text-foreground">Quick Access</h3>
        <div className="grid grid-cols-4 gap-2.5">
          <Link to="/teams-directory" className="flex flex-col items-center justify-center gap-1.5 rounded-[14px] bg-[var(--card)] py-2.5 px-1 border border-border-subtle hover:bg-hover transition-colors">
            <Users className="h-5 w-5 text-foreground" />
            <span className="text-[10px] font-medium text-muted-foreground text-center">Teams</span>
          </Link>
          <Link to="/groups" className="flex flex-col items-center justify-center gap-1.5 rounded-[14px] bg-[var(--card)] py-2.5 px-1 border border-border-subtle hover:bg-hover transition-colors">
            <Grid className="h-5 w-5 text-foreground" />
            <span className="text-[10px] font-medium text-muted-foreground text-center">Groups</span>
          </Link>
          <Link to="/fixtures" className="flex flex-col items-center justify-center gap-1.5 rounded-[14px] bg-[var(--card)] py-2.5 px-1 border border-border-subtle hover:bg-hover transition-colors">
            <CalendarDays className="h-5 w-5 text-foreground" />
            <span className="text-[10px] font-medium text-muted-foreground text-center">Fixtures</span>
          </Link>
          <Link to="/exclusive" className="group relative overflow-hidden flex flex-col items-center justify-center gap-1.5 rounded-[14px] bg-[var(--card)] py-2.5 px-1 shadow-[0_0_15px_-5px_rgba(124,58,237,0.2)]">
            {/* Continuous Border Light */}
            <div className="absolute inset-0 z-0 overflow-hidden rounded-[14px]">
              <div className="absolute inset-[-150%] animate-border-spin bg-[conic-gradient(from_0deg,transparent_75%,rgba(124,58,237,0.9)_100%)] opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
            
            {/* Inner Dark Mask - 1.5px border thickness */}
            <div className="absolute inset-[1.5px] rounded-[12px] bg-[var(--card)] z-10 transition-colors group-hover:bg-hover" />
            
            {/* Slow Premium Wave / Shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-violet-500/15 dark:via-white/10 to-transparent w-[50%] h-full animate-exclusive-sweep pointer-events-none z-10" />

            <Crown className="h-5 w-5 text-violet-600 dark:text-violet-400 relative z-20" />
            <span className="text-[10px] font-bold text-foreground text-center relative z-20">Exclusive</span>
          </Link>
        </div>
      </section>

      {/* 4. FEATURED WORLD CUPS */}
      <section className="mb-4">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[15px] font-bold text-foreground">Featured World Cups</h3>
        </div>
        <div className="flex w-full gap-3 overflow-x-auto pb-1 no-scrollbar snap-x">
          {FEATURED_CUPS.map((cup) => (
            <div
              key={cup.id}
              className="relative snap-start shrink-0 flex flex-col justify-end overflow-hidden rounded-2xl w-[130px] aspect-square text-left"
            >
              <img src={cup.image} alt={cup.year} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
              
              <div className="relative z-20 p-3">
                <div className="text-sm font-bold text-white leading-tight">{cup.year}</div>
                <div className="text-[11px] text-white/80 mt-0.5">{cup.host}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TOP RECORDS */}
      <section className="mb-4">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[15px] font-bold text-foreground">Top Records</h3>
          <Link to="/records" className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">View All</Link>
        </div>
        <div className="relative flex items-center justify-between overflow-hidden rounded-2xl bg-[var(--card)] border border-border-subtle p-5">
          <div className="relative z-10 w-1/2">
            <div className="text-sm font-medium text-muted-foreground mb-1">Most Goals</div>
            <div className="text-4xl font-bold text-foreground mb-2">16</div>
            <div className="text-sm font-bold text-foreground">M. Klose</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">2002, 2006, 2010, 2014</div>
          </div>
          
          <div className="relative z-10 w-[35%] shrink-0 h-28 overflow-hidden rounded-[20px] border border-border-subtle shadow-lg bg-muted">
            <img 
              src="/images/players/miroslav_klose.webp" 
              alt="Miroslav Klose"
              className="h-full w-full object-cover object-top grayscale-[85%]"
            />
          </div>
        </div>
      </section>

      {/* HIDDEN LIVE SECTION */}
      {ENABLE_LIVE && live.length > 0 && (
        <section className="mb-4">
          <h2 className="mb-4 flex items-center gap-2 text-[15px] font-bold text-red-400">
            <Radio className="h-4 w-4" /> Live Now
          </h2>
          <div className="flex flex-col gap-3">
            {live.map((m) => (
              <Link
                key={m.id}
                to="/news"
                preload="intent"
                className="flex flex-col gap-3 rounded-2xl bg-[var(--card)] px-4 py-4 border border-border-subtle"
              >
                <MatchTeamsRow m={m} />
                <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-3">
                  <span>{formatKickoff(m.utcDate)}</span>
                  <MatchMetaLine m={m} />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}

