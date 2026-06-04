import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Trophy, Users, Star, BarChart, MapPin } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import {
  HandOfGodIcon,
  ZidaneIcon,
  IniestaIcon,
  MessiTrophyIcon,
  ArgentinaFranceIcon,
  CrossbarIcon,
  MaracanazoIcon
} from "@/components/moment-icons";

export const Route = createFileRoute("/explore")({
  component: ExplorePage,
});

const PURPLE_GRADIENT = "linear-gradient(135deg, #111116 20%, #2b1b42 100%)";
const NAVY_GRADIENT = "linear-gradient(135deg, #0f121a 20%, #15223e 100%)";

const EXPLORE_CATEGORIES = [
  { id: "world-cups", title: "World Cups", icon: Trophy, link: "/journey" },
  { id: "teams", title: "Teams", icon: Users, link: "/teams" },
  { id: "legends", title: "Legends", icon: Star, link: "/legends" },
  { id: "records", title: "Records", icon: BarChart, link: "/records" },
  { id: "hosts", title: "Hosts", icon: MapPin, link: "/hosts" },
];

const DEFINING_MOMENTS = [
  { year: "1986", title: "Hand of God", Icon: HandOfGodIcon, gradient: PURPLE_GRADIENT, link: "/moments/hand-of-god" },
  { year: "2006", title: "Zidane Headbutt", Icon: ZidaneIcon, gradient: NAVY_GRADIENT, link: "/moments/zidane-headbutt" },
  { year: "2010", title: "Iniesta Wins It", Icon: IniestaIcon, gradient: PURPLE_GRADIENT, link: "/moments/iniesta-wins-it" },
  { year: "2022", title: "Messi Lifts The Trophy", Icon: MessiTrophyIcon, gradient: NAVY_GRADIENT, link: "/moments/messi-lifts-trophy" },
];

const FINALS_CAROUSEL = [
  { year: "2022", title: "Argentina vs France", score: "3-3 (4-2 pens)", Icon: ArgentinaFranceIcon, gradient: PURPLE_GRADIENT, link: "/greatest-finals" },
  { year: "2006", title: "Italy vs France", score: "1-1 (5-3 pens)", Icon: ZidaneIcon, gradient: NAVY_GRADIENT, link: "/greatest-finals" },
  { year: "1966", title: "England vs West Germany", score: "4-2 (a.e.t)", Icon: CrossbarIcon, gradient: PURPLE_GRADIENT, link: "/greatest-finals" },
  { year: "1950", title: "Uruguay vs Brazil", score: "2-1", Icon: MaracanazoIcon, gradient: NAVY_GRADIENT, link: "/greatest-finals" },
];

function ExplorePage() {
  return (
    <PageShell>
      {/* 1. HERO SECTION */}
      <section className="mb-8">
        <div 
          className="relative overflow-hidden rounded-3xl border border-border-subtle h-[140px] w-full flex items-center justify-between px-6"
          style={{ background: NAVY_GRADIENT }}
        >
          {/* Trophy line art */}
          <div className="absolute right-[-10px] top-0 bottom-0 flex items-center justify-end opacity-20">
            <Trophy size={160} strokeWidth={0.5} className="text-white" />
          </div>
          
          <div className="relative z-20 flex flex-col justify-center">
            <h1 className="text-2xl font-bold text-white tracking-tight mb-1">Explore World Cup History</h1>
            <p className="text-[13px] text-white/60 font-medium">
              Every Story. Every Champion. Every Moment.
            </p>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY NAVIGATION */}
      <section className="mb-10">
        <div className="grid grid-cols-3 gap-3">
          {EXPLORE_CATEGORIES.slice(0, 3).map((cat) => (
            <Link
              key={cat.id}
              to={cat.link}
              className="flex flex-col items-center justify-center gap-2 py-4 rounded-2xl bg-[var(--card)] border border-border-subtle transition-colors hover:bg-white/5 active:scale-[0.98]"
            >
              <cat.icon className="w-5 h-5 text-white/70" />
              <span className="text-[11px] font-bold text-white/90">{cat.title}</span>
            </Link>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 mt-3">
          {EXPLORE_CATEGORIES.slice(3, 5).map((cat) => (
            <Link
              key={cat.id}
              to={cat.link}
              className="flex flex-col items-center justify-center gap-2 py-4 rounded-2xl bg-[var(--card)] border border-border-subtle transition-colors hover:bg-white/5 active:scale-[0.98]"
            >
              <cat.icon className="w-5 h-5 text-white/70" />
              <span className="text-[11px] font-bold text-white/90">{cat.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. MOMENTS THAT DEFINED FOOTBALL */}
      <section className="mb-10">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Moments That Defined Football</h3>
          <Link to="/moments" className="text-[11px] font-bold text-foreground flex items-center gap-0.5">
            View All <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="flex flex-col gap-3">
          {DEFINING_MOMENTS.map((moment, idx) => (
            <Link
              key={idx}
              to={moment.link as any}
              className="group relative overflow-hidden rounded-[20px] bg-[var(--card)] border border-border-subtle h-[72px] w-full flex items-center transition-transform active:scale-[0.98]"
              style={{ background: moment.gradient }}
            >
              <div className="absolute right-2 top-0 bottom-0 flex items-center justify-end opacity-90 group-hover:opacity-100 transition-opacity">
                <moment.Icon size={100} className="text-white/85" />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent pointer-events-none" />
              
              <div className="relative z-20 px-5 w-full flex justify-between items-center">
                <div>
                  <div className="text-[10px] font-bold text-white/50 mb-0.5 tracking-widest">{moment.year}</div>
                  <div className="text-[15px] font-bold text-white leading-tight">{moment.title}</div>
                </div>
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 border border-white/10 group-hover:bg-white/20 transition-colors">
                  <ChevronRight className="h-3 w-3 text-white/80" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. THE GREATEST FINALS */}
      <section className="mb-10">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">The Greatest Finals</h3>
          <Link to="/greatest-finals" className="text-[11px] font-bold text-foreground flex items-center gap-0.5">
            View All <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
        
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-2">
          {FINALS_CAROUSEL.map((final, idx) => (
            <Link
              key={idx}
              to={final.link as any}
              className="group relative block overflow-hidden rounded-[24px] bg-[var(--card)] border border-border-subtle h-[140px] min-w-[260px] snap-center shrink-0 transition-transform active:scale-[0.98]"
              style={{ background: final.gradient }}
            >
              <div className="absolute right-[-20px] top-0 bottom-0 flex items-center justify-end opacity-85 group-hover:opacity-100 transition-opacity">
                <final.Icon size={180} className="text-white/60" />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent pointer-events-none" />
              
              <div className="relative z-20 flex h-full flex-col justify-between p-5">
                <div className="text-[9px] font-bold tracking-widest text-white/60">
                  {final.year} FINAL
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white mb-0.5 leading-tight">{final.title}</h2>
                  <p className="text-[11px] text-white/70 font-semibold tracking-wider">
                    {final.score}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

