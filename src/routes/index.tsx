import { createFileRoute, Link, useSearch, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { ChevronRight, Trophy, Bell, Star, Medal, Zap, Radio } from "lucide-react";
import { PageShell, Flag } from "@/components/PageShell";
import {
  getLiveMatches,
  getScorers,
  getTournamentOverview,
} from "@/lib/football.functions";
import { formatKickoff, MatchTeamsRow, MatchMetaLine } from "@/lib/match-display";
import { LIVE_MODE, ENABLE_LIVE } from "@/lib/feature-flags";

export const Route = createFileRoute("/")({ component: Home });

const FEATURED_CUPS = [
  { id: "wc-2022", year: "2022", host: "Qatar", image: "/images/historic/wc_2022.jpg" },
  { id: "wc-2018", year: "2018", host: "Russia", image: "/images/historic/wc_2018.jpg" },
  { id: "wc-2014", year: "2014", host: "Brazil", image: "/images/historic/wc_2014.jpg" },
  { id: "wc-2010", year: "2010", host: "South Africa", image: "/images/historic/wc_2010.jpg" },
  { id: "wc-2006", year: "2006", host: "Germany", image: "/images/historic/wc_2006.jpg" },
];

function Home() {
  const search = useSearch({ strict: false });
  const navigate = useNavigate();
  const seasonId = (search as any).season || "wc-2022";

  const liveFn = useServerFn(getLiveMatches);
  const overviewFn = useServerFn(getTournamentOverview);

  const liveQ = useQuery({
    queryKey: ["wc", "live", seasonId],
    queryFn: () => liveFn({ data: { limit: 20, seasonId } }),
    staleTime: 60_000,
    refetchInterval: LIVE_MODE ? 60_000 : false,
    enabled: LIVE_MODE && ENABLE_LIVE,
  });

  const overviewQ = useQuery({
    queryKey: ["wc", "overview", seasonId],
    queryFn: () => overviewFn({ data: { seasonId } }),
    staleTime: 60 * 60_000,
  });

  const live = liveQ.data?.matches ?? [];
  const overview = overviewQ.data;
  const heroImage = FEATURED_CUPS.find(c => c.id === seasonId)?.image || "/images/wc_default.png";

  return (
    <PageShell>
      {/* 1. HEADER */}
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <h1 className="text-[26px] tracking-tight font-bold text-white">FIFA World Cup</h1>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            The Ultimate Football Celebration
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--card)] border border-white/5">
          <Bell className="h-5 w-5 text-white" />
        </div>
      </div>

      {/* 2. HERO / CHAMPION SPOTLIGHT */}
      {overview && (
        <section className="mb-8">
          <Link
            to="/journey"
            className="group relative block overflow-hidden rounded-3xl bg-[#111111] border border-white/5 aspect-[16/9] w-full"
          >
            <img src={heroImage} alt="Hero" className="absolute inset-0 h-full w-full object-cover" />
            {/* Mock gradient overlay for the image feel */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/0 to-transparent z-10" />
            
            <div className="relative z-20 flex h-full flex-col justify-between p-6">
              <div>
                <div className="text-[13px] font-semibold tracking-wider text-muted-foreground mb-1">
                  {overview.year} WORLD CUP
                </div>
                <h2 className="text-3xl font-bold text-white">{overview.winner?.shortName || "Argentina"}</h2>
                <p className="text-sm text-muted-foreground font-medium mt-1">
                  World Champions
                </p>
              </div>
              
              <div className="mt-4 self-start">
                <span className="flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md px-4 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-white/20 border border-white/10">
                  Relive the Journey
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* 3. QUICK ACCESS (Replaced exact requested items) */}
      <section className="mb-10">
        <h3 className="mb-4 text-[15px] font-bold text-white">Quick Access</h3>
        <div className="grid grid-cols-4 gap-2.5">
          <Link to="/stats" className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-[var(--card)] py-4 px-1 border border-white/5 hover:bg-white/5 transition-colors">
            <Trophy className="h-6 w-6 text-white" />
            <span className="text-[11px] font-medium text-muted-foreground text-center">Champions</span>
          </Link>
          <Link to="/stats" className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-[var(--card)] py-4 px-1 border border-white/5 hover:bg-white/5 transition-colors">
            <Star className="h-6 w-6 text-white" />
            <span className="text-[11px] font-medium text-muted-foreground text-center">Top Scorers</span>
          </Link>
          <Link to="/matches" className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-[var(--card)] py-4 px-1 border border-white/5 hover:bg-white/5 transition-colors">
            <Medal className="h-6 w-6 text-white" />
            <span className="text-[11px] font-medium text-muted-foreground text-center">Greatest Finals</span>
          </Link>
          <Link to="/matches" className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-[var(--card)] py-4 px-1 border border-white/5 hover:bg-white/5 transition-colors">
            <Zap className="h-6 w-6 text-white" />
            <span className="text-[11px] font-medium text-muted-foreground text-center">Biggest Upsets</span>
          </Link>
        </div>
      </section>

      {/* 4. FEATURED WORLD CUPS */}
      <section className="mb-10">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[15px] font-bold text-white">Featured World Cups</h3>
        </div>
        <div className="flex w-full gap-3 overflow-x-auto pb-4 no-scrollbar snap-x">
          {FEATURED_CUPS.map((cup) => (
            <button
              key={cup.id}
              onClick={() => {
                navigate({
                  to: ".",
                  search: { season: cup.id } as any,
                  replace: true,
                });
              }}
              className="relative snap-start shrink-0 flex flex-col justify-end overflow-hidden rounded-2xl w-[130px] h-[180px] text-left transition-transform active:scale-95"
            >
              <img src={cup.image} alt={cup.year} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
              
              <div className="relative z-20 p-3">
                <div className="text-sm font-bold text-white leading-tight">{cup.year}</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">{cup.host}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. TOP RECORDS */}
      <section className="mb-10">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[15px] font-bold text-white">Top Records</h3>
          <Link to="/stats" search={{ season: seasonId }} className="text-xs font-medium text-muted-foreground hover:text-white transition-colors">View All</Link>
        </div>
        <div className="relative flex items-center justify-between overflow-hidden rounded-2xl bg-[var(--card)] border border-white/5 p-5">
          <div className="relative z-10 w-1/2">
            <div className="text-sm font-medium text-muted-foreground mb-1">Most Goals</div>
            <div className="text-4xl font-bold text-white mb-2">16</div>
            <div className="text-sm font-bold text-white">M. Klose</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">2002, 2006, 2010, 2014</div>
          </div>
          
          <div className="relative z-10 w-[35%] shrink-0 h-28 overflow-hidden rounded-[20px] border border-white/10 shadow-lg bg-[#111111]">
            <img 
              src="/images/players/miroslav_klose.webp" 
              alt="Miroslav Klose"
              className="h-full w-full object-cover object-top grayscale-[85%] opacity-80"
            />
          </div>
        </div>
      </section>

      {/* HIDDEN LIVE SECTION */}
      {ENABLE_LIVE && live.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 flex items-center gap-2 text-[15px] font-bold text-red-400">
            <Radio className="h-4 w-4" /> Live Now
          </h2>
          <div className="flex flex-col gap-3">
            {live.map((m) => (
              <Link
                key={m.id}
                to="/matches"
                preload="intent"
                className="flex flex-col gap-3 rounded-2xl bg-[var(--card)] px-4 py-4 border border-white/5"
              >
                <MatchTeamsRow m={m} />
                <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-[#38383A] pt-3">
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

