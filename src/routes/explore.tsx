import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/explore")({
  component: ExplorePage,
});

const EXPLORE_CATEGORIES = [
  { id: "world-cups", title: "World Cups", image: "/images/historic/wc_2022.jpg", link: "/journey" },
  { id: "teams", title: "Teams", image: "https://upload.wikimedia.org/wikipedia/commons/1/17/France_national_football_team_2018.jpg", link: "/teams" },
  { id: "legends", title: "Legends", image: "/images/players/miroslav_klose.webp", link: "/legends" },
  { id: "records", title: "Records", image: "https://upload.wikimedia.org/wikipedia/commons/7/75/Miroslav_Klose_2014.jpg", link: "/records" },
  { id: "hosts", title: "Hosts", image: "https://upload.wikimedia.org/wikipedia/commons/3/36/Maracan%C3%A3_Stadium_in_Rio_de_Janeiro.jpg", link: "/hosts" },
];

const DEFINING_MOMENTS = [
  { year: "1986", title: "Hand of God", image: "https://upload.wikimedia.org/wikipedia/commons/6/67/Maradona_vs_england.jpg", link: "/moments/hand-of-god" },
  { year: "2006", title: "Zidane Headbutt", image: "https://upload.wikimedia.org/wikipedia/commons/1/19/Zinedine_zidane_wcf_2006-edit.jpg", link: "/moments/zidane-headbutt" },
  { year: "2010", title: "Iniesta Wins It", image: "/images/historic/wc_2010.jpg", link: "/moments/iniesta-wins-it" },
  { year: "2022", title: "Messi Lifts The Trophy", image: "https://upload.wikimedia.org/wikipedia/commons/6/65/Argentina_3-3_Francia_-_Copa_Mundial_2022_-_Argentina_campe%C3%B3n.jpg", link: "/moments/messi-lifts-trophy" },
];

function ExplorePage() {
  return (
    <PageShell>
      {/* 1. HERO SECTION */}
      <section className="mb-10">
        <div className="relative overflow-hidden rounded-3xl bg-[#111111] border border-border-subtle aspect-[4/3] w-full group">
          <img 
            src="/images/historic/wc_2022.jpg" 
            alt="World Cup Trophy" 
            className="absolute inset-0 h-full w-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/10 z-10" />
          
          <div className="relative z-20 flex h-full flex-col justify-end p-6">
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Explore World Cup History</h1>
              <p className="text-[15px] text-white/80 font-medium leading-relaxed">
                Every Story.<br/>
                Every Champion.<br/>
                Every Moment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORE GRID */}
      <section className="mb-12">
        <div className="grid grid-cols-6 gap-3">
          {EXPLORE_CATEGORIES.map((cat, index) => (
            <Link
              key={cat.id}
              to={cat.link}
              className={`group relative aspect-square overflow-hidden rounded-2xl bg-[var(--card)] border border-border-subtle col-span-2 ${
                index === 3 ? "col-start-2" : ""
              }`}
            >
              <img 
                src={cat.image} 
                alt={cat.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:opacity-80"
              />
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 w-full p-3 z-20">
                <span className="text-[12px] font-bold leading-tight text-white block">
                  {cat.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED FINAL (CENTERPIECE) */}
      <section className="mb-12">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[13px] font-bold text-foreground uppercase tracking-wider text-muted-foreground">The Greatest Finals</h3>
          <Link to="/greatest-finals" className="text-[12px] font-semibold text-foreground flex items-center gap-0.5">
            View All <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <Link
          to="/greatest-finals"
          className="group relative block overflow-hidden rounded-3xl bg-[#111111] border border-border-subtle aspect-[21/9] w-full"
        >
          <img 
            src="/images/historic/wc_2006.jpg" 
            alt="Italy vs France 2006" 
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent z-10" />
          
          <div className="relative z-20 flex h-full flex-col justify-end p-6">
            <div className="text-[12px] font-bold tracking-widest text-white/80 mb-2">
              2006 FIFA WORLD CUP FINAL
            </div>
            <h2 className="text-3xl font-bold text-white mb-2 leading-tight">Italy vs France</h2>
            <p className="text-sm text-white/80 font-medium">
              A dramatic night in Berlin that ended in penalties and a shocking red card.
            </p>
          </div>
        </Link>
      </section>

      {/* 4. MOMENTS THAT DEFINED FOOTBALL */}
      <section className="mb-12">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[13px] font-bold text-foreground uppercase tracking-wider text-muted-foreground">Moments That Defined Football</h3>
          <Link to="/moments" className="text-[12px] font-semibold text-foreground flex items-center gap-0.5">
            View All <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="flex flex-col gap-4">
          {DEFINING_MOMENTS.map((moment, idx) => (
            <Link
              key={idx}
              to={moment.link as any}
              className="group relative overflow-hidden rounded-2xl bg-[var(--card)] border border-border-subtle h-[115px] w-full flex items-center"
            >
              <img 
                src={moment.image} 
                alt={moment.title}
                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent z-10 w-[85%]" />
              <div className="relative z-20 p-5 w-full flex justify-between items-center">
                <div>
                  <div className="text-[12px] font-semibold text-white/80 mb-1">{moment.year}</div>
                  <div className="text-lg font-bold text-white leading-tight">{moment.title}</div>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/20 backdrop-blur-md transition-colors group-hover:bg-black/40 border border-white/10 shrink-0">
                  <ChevronRight className="h-4 w-4 text-white" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
