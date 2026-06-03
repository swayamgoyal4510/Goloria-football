import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { PageShell } from "@/components/PageShell";
import { MapPin, Users, Globe2, Building2, Crown, Info, Calendar } from "lucide-react";
import { HOST_TIMELINE, ICONIC_STADIUMS, HOSTING_FACTS, HostEdition } from "@/lib/hosts-data";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";

export const Route = createFileRoute("/hosts")({
  component: HostsPage,
});

function HostsPage() {
  const completedTournaments = HOST_TIMELINE.filter(h => !h.isUpcoming);
  const upcomingTournaments = HOST_TIMELINE.filter(h => h.isUpcoming);
  
  const [selectedHost, setSelectedHost] = useState<HostEdition | null>(null);

  return (
    <PageShell>
      {/* 1. PAGE HEADER */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-border-subtle pb-3">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">The Host Nations</h1>
        <p className="text-muted-foreground text-[13px] font-medium">
          The historical archive of every World Cup destination.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-2">
        {/* LEFT COLUMN (Main Timeline) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* TIMELINE */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-6 w-1 bg-primary rounded-full" />
              <h2 className="text-xl font-bold text-foreground">Host Timeline</h2>
            </div>
            
            <div className="space-y-2 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border-subtle before:to-transparent">
              {completedTournaments.map((host, idx) => (
                <div key={host.year} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full border-[3px] border-background bg-primary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
                    <span className="text-[9px] font-bold text-primary-foreground">{host.year}</span>
                  </div>
                  
                  <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-2rem)] bg-[var(--card)] p-3 rounded-xl border border-border-subtle hover:border-primary/50 transition-colors">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-lg font-bold text-foreground leading-tight">{host.country}</h3>
                      {host.champion === host.country && (
                        <Crown className="w-4 h-4 text-[var(--gold)] shrink-0" />
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-border-subtle/50">
                      <div>
                        <div className="text-[9px] uppercase font-bold text-muted-foreground mb-0.5">Total Attendance</div>
                        <div className="flex items-center gap-1 text-xs font-semibold text-foreground">
                          <Users className="w-3 h-3 text-emerald-500" /> {host.attendanceTotal}
                        </div>
                      </div>
                      
                      {/* INTERACTIVE INFRASTRUCTURE BLOCK */}
                      <div 
                        onClick={() => setSelectedHost(host)}
                        className="group/infra cursor-pointer select-none active:scale-95 transition-all p-1.5 -m-1.5 rounded-lg hover:bg-foreground/5 active:bg-foreground/10"
                      >
                        <div className="text-[9px] uppercase font-bold text-muted-foreground mb-0.5 group-hover/infra:text-foreground/70 transition-colors flex items-center gap-1">
                          Infrastructure
                          <div className="w-1 h-1 rounded-full bg-blue-500/50" />
                        </div>
                        <div className="flex items-center gap-1 text-xs font-semibold text-foreground group-hover/infra:text-blue-500 transition-colors">
                          <Building2 className="w-3 h-3 text-blue-500" /> {host.cities} Cities, {host.stadiums} Stadiums
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* UPCOMING HOSTS */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-6 w-1 bg-amber-500 rounded-full" />
              <h2 className="text-xl font-bold text-foreground">Upcoming Destinations</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {upcomingTournaments.map(host => (
                <div key={host.year} className="bg-[var(--card)] p-3 rounded-xl border border-amber-500/30 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Calendar className="w-10 h-10 text-amber-500" />
                  </div>
                  <div className="text-amber-500 font-bold text-xs mb-0.5">{host.year}</div>
                  <h3 className="text-base font-bold text-foreground mb-1 leading-tight">{host.country}</h3>
                  <div className="text-[11px] text-muted-foreground font-medium leading-snug">
                    {host.year === 2026 ? "First 48-team tournament across 16 cities" : 
                     host.year === 2030 ? "Centenary celebration spanning 3 continents" : 
                     "First winter tournament in Saudi Arabia"}
                  </div>
                  {/* Interactive Upcoming Infra */}
                  {host.cityNames && host.cityNames.length > 0 && (
                    <div 
                      onClick={() => setSelectedHost(host)}
                      className="mt-2 pt-2 border-t border-border-subtle/50 group/infra cursor-pointer select-none active:scale-95 transition-all p-1.5 -mx-1.5 -mb-1.5 rounded-lg hover:bg-foreground/5 active:bg-foreground/10"
                    >
                      <div className="text-[9px] uppercase font-bold text-muted-foreground mb-0.5 group-hover/infra:text-foreground/70 transition-colors flex items-center gap-1">
                        Infrastructure
                        <div className="w-1 h-1 rounded-full bg-blue-500/50" />
                      </div>
                      <div className="flex items-center gap-1 text-xs font-semibold text-foreground group-hover/infra:text-blue-500 transition-colors">
                        <Building2 className="w-3 h-3 text-blue-500" /> {host.cities} Cities, {host.stadiums} Stadiums
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN (Sidebar items) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* HOSTING FACTS */}
          <section>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 px-1">Hosting Records</h3>
            <div className="flex flex-col gap-2">
              {HOSTING_FACTS.map((fact, idx) => (
                <div key={idx} className="bg-[var(--card)] p-3 rounded-xl border border-border-subtle">
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Info className="w-3 h-3 text-primary" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5">{fact.label}</div>
                      <div className="text-base font-bold text-foreground leading-tight mb-1">{fact.value}</div>
                      <p className="text-xs text-foreground/70 leading-snug">{fact.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ICONIC STADIUMS */}
          <section>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 px-1">Iconic Stadiums</h3>
            <div className="flex flex-col gap-3">
              {ICONIC_STADIUMS.map((stadium, idx) => (
                <div key={idx} className="group overflow-hidden rounded-xl bg-[var(--card)] border border-border-subtle cursor-pointer">
                  <div className="relative h-20 overflow-hidden bg-[var(--card)]">
                    <SafeImage 
                      src={stadium.image} 
                      alt={stadium.name}
                      className="absolute inset-0 h-full w-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                    <div className="absolute bottom-2 left-2 right-2 z-20">
                      <h4 className="text-white font-bold text-sm leading-tight">{stadium.name}</h4>
                      <div className="flex items-center gap-1 text-white/80 text-[10px] mt-0.5">
                        <MapPin className="w-2.5 h-2.5" /> {stadium.location}
                      </div>
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="flex justify-between items-center mb-1.5 pb-1.5 border-b border-border-subtle/50">
                      <span className="text-[11px] font-medium text-muted-foreground">Capacity: <strong className="text-foreground">{stadium.capacity}</strong></span>
                      <span className="text-[9px] font-bold uppercase bg-primary/10 text-primary px-1.5 py-0.5 rounded">{stadium.hosted}</span>
                    </div>
                    <p className="text-[11px] text-foreground/80 leading-snug line-clamp-2">
                      {stadium.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>

      {/* NATIVE-STYLE BOTTOM SHEET DRAWER */}
      <Drawer open={!!selectedHost} onOpenChange={(open) => !open && setSelectedHost(null)}>
        <DrawerContent className="bg-background border-border-subtle max-h-[85vh] rounded-t-3xl">
          <div className="mx-auto w-full max-w-2xl pb-8">
            <DrawerHeader className="pb-4">
              <DrawerTitle className="text-2xl font-bold flex items-center gap-2">
                {selectedHost?.year} {selectedHost?.country}
              </DrawerTitle>
              <DrawerDescription>
                Detailed Infrastructure Overview
              </DrawerDescription>
            </DrawerHeader>
            
            <div className="p-4 overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* CITIES LIST */}
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center justify-between border-b border-border-subtle pb-2">
                    Host Cities <span className="bg-primary/20 text-primary px-2 py-0.5 rounded-full text-xs">{selectedHost?.cities}</span>
                  </h4>
                  <ul className="space-y-2">
                    {selectedHost?.cityNames?.map((city, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-foreground font-medium text-sm">
                        <span className="text-primary mt-0.5">•</span> {city}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* STADIUMS LIST */}
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center justify-between border-b border-border-subtle pb-2">
                    Stadiums <span className="bg-blue-500/20 text-blue-500 px-2 py-0.5 rounded-full text-xs">{selectedHost?.stadiums}</span>
                  </h4>
                  <ul className="space-y-2">
                    {selectedHost?.stadiumNames?.map((stadium, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-foreground font-medium text-sm">
                        <span className="text-blue-500 mt-0.5">•</span> {stadium}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>
          </div>
        </DrawerContent>
      </Drawer>

    </PageShell>
  );
}

function SafeImage({ src, alt, className }: { src: string, alt: string, className?: string }) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Local fallback image guaranteed to exist
  const fallbackSrc = "/images/historic/wc_2022.jpg";
  const finalSrc = error ? fallbackSrc : src;

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      if (imgRef.current.naturalWidth === 0) {
        setError(true);
      }
      setLoaded(true);
    }
  }, [finalSrc]);

  if (import.meta.env.DEV && error) {
    console.warn(`[IMAGE LOAD FAILED] Source: ${src}`);
  }

  return (
    <>
      {!loaded && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/50 animate-pulse z-0">
          <div className="w-6 h-6 rounded-full border-2 border-border-subtle border-t-primary animate-spin" />
        </div>
      )}
      <img 
        ref={imgRef}
        src={finalSrc} 
        alt={alt}
        className={`${className} object-cover transition-all duration-700 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setError(true);
          setLoaded(true);
        }}
      />
    </>
  );
}
