import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ChevronRight } from "lucide-react";

export const Route = createFileRoute("/journey/")({
  component: JourneyHub,
});

const JOURNEYS = [
  { id: "2022", year: "2022", champion: "Argentina", host: "Qatar", image: "/images/historic/wc_2022.jpg" },
  { id: "2018", year: "2018", champion: "France", host: "Russia", image: "/images/historic/wc_2018.jpg" },
  { id: "2014", year: "2014", champion: "Germany", host: "Brazil", image: "/images/historic/wc_2014.jpg" },
  { id: "2010", year: "2010", champion: "Spain", host: "South Africa", image: "/images/historic/wc_2010.jpg" },
  { id: "2006", year: "2006", champion: "Italy", host: "Germany", image: "/images/historic/wc_2006.jpg" },
  { id: "2002", year: "2002", champion: "Brazil", host: "South Korea & Japan", image: "/images/historic/wc_2002.jpg" },
  { id: "1998", year: "1998", champion: "France", host: "France", image: "/images/historic/wc_1998.jpg" },
];

function JourneyHub() {
  return (
    <PageShell>
      <PageHeader title="World Cup Journey" subtitle="Relive the greatest moments in football history" hideSeasonSelector />
      
      <div className="flex flex-col gap-5">
        {JOURNEYS.map((j) => (
          <Link
            key={j.id}
            to="/journey/$year"
            params={{ year: j.id }}
            className="group relative block overflow-hidden rounded-3xl bg-[#111111] border border-border-subtle aspect-[16/9] w-full transition-transform active:scale-[0.98]"
          >
            <img 
              src={j.image} 
              alt={`${j.year} World Cup`} 
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
            
            <div className="relative z-20 flex h-full flex-col justify-between p-6">
              <div className="flex justify-between items-start">
                <div className="text-[11px] font-bold tracking-widest text-[#1C1C1E] dark:text-white/80 uppercase rounded-full bg-white/95 dark:bg-black/40 backdrop-blur-md px-3 py-1 border border-[#D1D1D6] dark:border-white/10 shadow-sm">
                  {j.host}
                </div>
              </div>
              
              <div>
                <div className="text-[13px] font-semibold tracking-wider text-white/80 mb-1">
                  {j.year} CHAMPIONS
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">{j.champion}</h2>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 group-hover:text-white transition-colors">
                  Relive the Journey
                  <ChevronRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
