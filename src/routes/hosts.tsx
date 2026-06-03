import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect, memo } from "react";
import { PageShell } from "@/components/PageShell";
import { MapPin, Users, Building2, Crown, Info, Calendar, Trophy, X, ChevronRight } from "lucide-react";
import { HOST_TIMELINE, ICONIC_STADIUMS, HOSTING_FACTS, HostEdition, IconicStadium } from "@/lib/hosts-data";
import { STADIUM_ICON_MAP } from "@/components/stadium-icons";
import { StadiumCarouselErrorBoundary } from "@/components/StadiumCarouselErrorBoundary";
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

  // Drawer state isolated to dedicated controllers to prevent full-page re-renders
  const [selectedHost, setSelectedHost] = useState<HostEdition | null>(null);
  const [selectedStadium, setSelectedStadium] = useState<IconicStadium | null>(null);

  return (
    <PageShell>
      {/* PAGE HEADER */}
      <div className="mb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-border-subtle pb-2">
        <h1 className="text-xl md:text-2xl font-bold text-foreground tracking-tight">The Host Nations</h1>
        <p className="text-muted-foreground text-[13px] font-medium">
          The historical archive of every World Cup destination.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-2">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-5">

          {/* TIMELINE */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-5 w-1 bg-primary rounded-full" />
              <h2 className="text-lg font-bold text-foreground">Host Timeline</h2>
            </div>

            <div className="space-y-1.5 relative before:absolute before:inset-0 before:ml-3 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border-subtle before:to-transparent">
              {completedTournaments.map((host) => (
                <div key={host.year} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-background bg-primary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10 ml-0.5">
                    <span className="text-[8px] font-bold text-primary-foreground leading-none">{host.year}</span>
                  </div>

                  <div className="w-[calc(100%-2.25rem)] md:w-[calc(50%-1.5rem)] bg-[var(--card)] p-2 rounded-lg border border-border-subtle hover:border-primary/50 transition-colors">
                    <div className="flex items-center justify-between mb-0.5">
                      <h3 className="text-base font-bold text-foreground leading-tight">{host.country}</h3>
                      {host.champion === host.country && (
                        <Crown className="w-3 h-3 text-[var(--gold)] shrink-0" />
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mt-1.5 pt-1.5 border-t border-border-subtle/50">
                      <div>
                        <div className="text-[8px] uppercase font-bold text-muted-foreground mb-0.5">Total Attendance</div>
                        <div className="flex items-center gap-1 text-[10px] font-semibold text-foreground">
                          <Users className="w-2.5 h-2.5 text-emerald-500" /> {host.attendanceTotal}
                        </div>
                      </div>

                      {/* FIX: <button> instead of <div onClick> — eliminates tap-delay and pointer event mismatch */}
                      <button
                        type="button"
                        onClick={() => setSelectedHost(host)}
                        className="group/infra text-left cursor-pointer rounded-md hover:bg-foreground/5 active:bg-foreground/10 p-1 -m-1 transition-colors"
                      >
                        <div className="text-[8px] uppercase font-bold text-muted-foreground mb-0.5 group-hover/infra:text-foreground/70 transition-colors flex items-center gap-1">
                          Infrastructure
                          <div className="w-1 h-1 rounded-full bg-blue-500/50" />
                        </div>
                        <div className="flex items-center gap-1 text-[10px] font-semibold text-foreground group-hover/infra:text-blue-500 transition-colors">
                          <Building2 className="w-2.5 h-2.5 text-blue-500 shrink-0" />
                          <span className="truncate">{host.cities} Cities, {host.stadiums} Stadiums</span>
                          <ChevronRight className="w-3 h-3 text-muted-foreground group-hover/infra:text-blue-500 transition-colors shrink-0 -ml-0.5" />
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* UPCOMING HOSTS */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-5 w-1 bg-amber-500 rounded-full" />
              <h2 className="text-lg font-bold text-foreground">Upcoming Destinations</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {upcomingTournaments.map(host => (
                <div key={host.year} className="bg-[var(--card)] p-2 rounded-lg border border-amber-500/30 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-1.5 opacity-10">
                    <Calendar className="w-8 h-8 text-amber-500" />
                  </div>
                  <div className="text-amber-500 font-bold text-[10px] leading-none mb-0.5">{host.year}</div>
                  <h3 className="text-sm font-bold text-foreground mb-0.5 leading-tight">{host.country}</h3>
                  <div className="text-[10px] text-muted-foreground font-medium leading-tight">
                    {host.year === 2026 ? "First 48-team tournament across 16 cities" :
                     host.year === 2030 ? "Centenary celebration spanning 3 continents" :
                     "First winter tournament in Saudi Arabia"}
                  </div>
                  {/* FIX: <button> instead of <div onClick> */}
                  {host.cityNames && host.cityNames.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedHost(host)}
                      className="w-full text-left mt-1.5 pt-1.5 border-t border-border-subtle/50 group/infra cursor-pointer rounded-md hover:bg-foreground/5 active:bg-foreground/10 p-1 -mx-1 -mb-1 transition-colors"
                    >
                      <div className="text-[8px] uppercase font-bold text-muted-foreground mb-0.5 group-hover/infra:text-foreground/70 transition-colors flex items-center gap-1">
                        Infrastructure
                        <div className="w-1 h-1 rounded-full bg-blue-500/50" />
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-foreground group-hover/infra:text-blue-500 transition-colors">
                        <Building2 className="w-2.5 h-2.5 text-blue-500 shrink-0" />
                        <span className="truncate">{host.cities} Cities, {host.stadiums} Stadiums</span>
                        <ChevronRight className="w-3 h-3 text-muted-foreground group-hover/infra:text-blue-500 transition-colors shrink-0 -ml-0.5" />
                      </div>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-4 space-y-5">

          {/* HOSTING FACTS */}
          <section>
            <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">Hosting Records</h3>
            <div className="flex flex-col gap-1.5">
              {HOSTING_FACTS.map((fact, idx) => (
                <div key={idx} className="bg-[var(--card)] p-2 rounded-lg border border-border-subtle">
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Info className="w-2.5 h-2.5 text-primary" />
                    </div>
                    <div>
                      <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5 leading-none">{fact.label}</div>
                      <div className="text-sm font-bold text-foreground leading-none mb-0.5 mt-1">{fact.value}</div>
                      <p className="text-[10px] text-foreground/70 leading-tight">{fact.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ICONIC STADIUMS */}
          <section>
            <div className="flex items-center justify-between mb-2 px-1">
              <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Iconic Stadiums</h3>
              <span className="text-[10px] text-muted-foreground font-medium">{ICONIC_STADIUMS.length} stadiums →</span>
            </div>
            <StadiumCarouselErrorBoundary>
              <StadiumCarousel onSelect={setSelectedStadium} />
            </StadiumCarouselErrorBoundary>
          </section>

        </div>
      </div>

      {/* ── INFRASTRUCTURE DRAWER ────────────────────────────────────────────── */}
      {/* FIX: shouldScaleBackground={false} eliminates full-page repaint on open */}
      <Drawer open={!!selectedHost} onOpenChange={(open) => !open && setSelectedHost(null)} shouldScaleBackground={false}>
        <DrawerContent className="bg-background border-border-subtle rounded-t-3xl flex flex-col max-h-[70vh]">
          {/* FIX: Proper flex layout so the list scrolls inside a constrained sheet */}
          <div className="mx-auto w-full max-w-lg flex flex-col min-h-0 pb-safe">

            {/* Header row with close button */}
            <div className="flex items-start justify-between px-5 pt-5 pb-3 shrink-0">
              <div>
                <DrawerTitle className="text-xl font-bold leading-tight">
                  {selectedHost?.year} {selectedHost?.country}
                </DrawerTitle>
                <DrawerDescription className="text-[12px] text-muted-foreground mt-0.5">
                  Infrastructure Overview
                </DrawerDescription>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHost(null)}
                className="w-8 h-8 rounded-full bg-foreground/8 hover:bg-foreground/15 flex items-center justify-center transition-colors shrink-0 ml-3 mt-0.5"
                aria-label="Close"
              >
                <X className="w-4 h-4 text-foreground" />
              </button>
            </div>

            {/* Scrollable content — constrained so it never overflows the sheet */}
            <div className="overflow-y-auto flex-1 min-h-0 px-5 pb-8">
              <div className="grid grid-cols-2 gap-6">

                {/* CITIES */}
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center justify-between border-b border-border-subtle pb-1.5">
                    Cities <span className="bg-primary/15 text-primary px-1.5 py-0.5 rounded-full text-[9px] font-bold">{selectedHost?.cities}</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedHost?.cityNames?.map((city, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 text-[12px] text-foreground font-medium leading-snug">
                        <span className="text-primary mt-0.5 shrink-0">•</span> {city}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* STADIUMS */}
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center justify-between border-b border-border-subtle pb-1.5">
                    Stadiums <span className="bg-blue-500/15 text-blue-500 px-1.5 py-0.5 rounded-full text-[9px] font-bold">{selectedHost?.stadiums}</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedHost?.stadiumNames?.map((stadium, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 text-[12px] text-foreground font-medium leading-snug">
                        <span className="text-blue-500 mt-0.5 shrink-0">•</span> {stadium}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>
          </div>
        </DrawerContent>
      </Drawer>

      {/* ── STADIUM DETAIL DRAWER ─────────────────────────────────────────────── */}
      {/* FIX: shouldScaleBackground={false} eliminates full-page repaint on open */}
      <Drawer open={!!selectedStadium} onOpenChange={(open) => !open && setSelectedStadium(null)} shouldScaleBackground={false}>
        <DrawerContent className="bg-background border-border-subtle max-h-[85vh] flex flex-col rounded-t-3xl">
          {/* FIX: Named component instead of IIFE — prevents reconciler from forcing full subtree remount */}
          <StadiumDrawerContent
            stadium={selectedStadium}
            onClose={() => setSelectedStadium(null)}
          />
        </DrawerContent>
      </Drawer>

    </PageShell>
  );
}

// ─── Stadium Drawer Content ────────────────────────────────────────────────────
// FIX: Extracted from an IIFE pattern to a named component so React's reconciler
// treats it as a stable node type and can apply bailout optimizations.

const StadiumDrawerContent = memo(function StadiumDrawerContent({
  stadium,
  onClose,
}: {
  stadium: IconicStadium | null;
  onClose: () => void;
}) {
  if (!stadium) return null;
  const StadiumIcon = STADIUM_ICON_MAP[stadium.stadiumKey];

  return (
    <div className="flex flex-col min-h-0 h-full">
      {/* Hero */}
      <div
        className="relative flex shrink-0 items-center justify-center h-[160px] rounded-t-3xl overflow-hidden"
        style={{ background: stadium.gradient }}
      >
        <StadiumIcon size={130} className="text-white/90 mt-2" />
        {/* Badge */}
        <div className="absolute top-3 left-4 bg-white/20 rounded-full px-2 py-1">
          <span className="text-[11px] font-bold text-white">{stadium.badge}</span>
        </div>
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-4 w-7 h-7 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors z-50"
          aria-label="Close details"
        >
          <X className="w-4 h-4 text-white" />
        </button>
      </div>

      {/* Accent divider */}
      <div className="h-[1px] shrink-0 w-full" style={{ backgroundColor: stadium.accentColor + "4D" }} />

      <DrawerHeader className="pb-2 px-5 pt-4 shrink-0 text-left">
        <DrawerTitle className="text-xl font-bold leading-tight">{stadium.name}</DrawerTitle>
        <DrawerDescription className="flex items-center gap-1 text-[13px] text-foreground/70 font-medium mt-0.5">
          <MapPin className="w-3 h-3" /> {stadium.location}
        </DrawerDescription>
      </DrawerHeader>

      {/* Scrollable body */}
      <div className="px-5 pb-8 overflow-y-auto flex-1 min-h-0">
        {/* Stat chips */}
        <div className="flex gap-2 mb-4">
          <div className="flex-1 bg-[var(--card)] border border-border-subtle rounded-lg px-3 py-2 text-center">
            <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5">Capacity</div>
            <div className="text-sm font-bold text-foreground">{stadium.capacity}</div>
          </div>
          <div className="flex-1 bg-[var(--card)] border border-border-subtle rounded-lg px-3 py-2 text-center">
            <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5">Built</div>
            <div className="text-sm font-bold text-foreground">{stadium.yearBuilt}</div>
          </div>
          <div className="flex-1 bg-[var(--card)] border border-border-subtle rounded-lg px-3 py-2 text-center">
            <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5">Finals</div>
            <div className="text-sm font-bold text-foreground">{stadium.statYears}</div>
          </div>
        </div>

        {/* Description */}
        <p className="text-[13px] text-foreground/80 leading-relaxed mb-4">
          {stadium.description}
        </p>

        {/* Key Moments */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="w-3.5 h-3.5 text-primary" />
            <h4 className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Key Moments</h4>
          </div>
          <ul className="space-y-2">
            {stadium.keyMoments.map((moment, i) => (
              <li key={i} className="flex items-start gap-2 text-[12px] text-foreground/80 leading-snug">
                <span className="text-primary mt-0.5 shrink-0">•</span> {moment}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
});

// ─── SafeImage ────────────────────────────────────────────────────────────────
// Retained for any other sections that may still reference it.

function SafeImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const fallbackSrc = "/images/historic/wc_2022.jpg";
  const finalSrc = error ? fallbackSrc : src;

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      if (imgRef.current.naturalWidth === 0) setError(true);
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
        className={`${className} object-cover transition-all duration-700 group-hover:scale-105 ${loaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setLoaded(true)}
        onError={() => { setError(true); setLoaded(true); }}
      />
    </>
  );
}

// ─── Stadium Carousel ─────────────────────────────────────────────────────────

function StadiumCarousel({ onSelect }: { onSelect: (s: IconicStadium) => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [thumbLeft, setThumbLeft] = useState(0);
  const [thumbWidth, setThumbWidth] = useState(50);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    function updatePip() {
      if (!el) return;
      const { scrollLeft, scrollWidth, clientWidth } = el;
      const ratio = clientWidth / scrollWidth;
      const maxThumb = clientWidth - ratio * clientWidth;
      const scrollRatio = scrollWidth > clientWidth ? scrollLeft / (scrollWidth - clientWidth) : 0;
      setThumbWidth(ratio * 100);
      setThumbLeft(scrollRatio * maxThumb);
    }

    updatePip();
    el.addEventListener("scroll", updatePip, { passive: true });
    return () => el.removeEventListener("scroll", updatePip);
  }, []);

  return (
    <div>
      <div
        ref={scrollRef}
        className="flex flex-row overflow-x-auto gap-2.5 pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        style={{
          scrollSnapType: "x proximity",
          WebkitOverflowScrolling: "touch",
        } as React.CSSProperties}
      >
        {ICONIC_STADIUMS.map((stadium) => (
          <StadiumCard key={stadium.stadiumKey} stadium={stadium} onSelect={onSelect} />
        ))}
      </div>

      {/* Scroll pip */}
      <div className="relative h-[2px] w-full rounded-full bg-border-subtle mt-2 overflow-hidden">
        <div
          className="absolute h-[2px] rounded-full bg-primary/50 transition-none"
          style={{ width: `${thumbWidth}%`, left: `${thumbLeft}px` }}
        />
      </div>
    </div>
  );
}

// ─── Stadium Card ─────────────────────────────────────────────────────────────
// FIX: Wrapped in React.memo — prevents re-render when parent drawer state changes.

const StadiumCard = memo(function StadiumCard({
  stadium,
  onSelect,
}: {
  stadium: IconicStadium;
  onSelect: (s: IconicStadium) => void;
}) {
  const StadiumIcon = STADIUM_ICON_MAP[stadium.stadiumKey];

  return (
    <button
      className="relative flex-none w-[47%] h-[224px] rounded-2xl overflow-hidden cursor-pointer
                 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
                 transition-shadow hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)] group"
      style={{
        scrollSnapAlign: "start",
        touchAction: "pan-x pan-y",
      } as React.CSSProperties}
      onClick={() => onSelect(stadium)}
      aria-label={`View ${stadium.name} details`}
    >
      {/* Hero */}
      <div
        className="relative flex items-center justify-center h-[130px] overflow-hidden"
        style={{ background: stadium.gradient }}
      >
        <div className="absolute top-2 right-2 bg-white/20 rounded-full px-1.5 py-0.5 z-10">
          <span className="text-[10px] font-bold text-white leading-none">{stadium.badge}</span>
        </div>
        <div className="transition-transform duration-300 group-hover:scale-[1.06]">
          <StadiumIcon size={104} className="text-white/90" />
        </div>
      </div>

      {/* Accent divider */}
      <div className="h-[1px] w-full" style={{ backgroundColor: stadium.accentColor + "4D" }} />

      {/* Info area */}
      <div className="flex flex-col p-2.5 bg-[var(--card)] h-[93px]">
        <h4 className="text-[13px] font-bold text-foreground leading-tight line-clamp-1 mb-0.5">
          {stadium.name}
        </h4>
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground mb-auto">
          <MapPin className="w-2.5 h-2.5 shrink-0" />
          <span className="truncate">{stadium.location}</span>
        </div>
        <div className="flex gap-1.5 mt-1.5">
          <span className="text-[9px] font-semibold bg-foreground/10 text-foreground px-1.5 py-0.5 rounded-md border border-border-subtle/50 truncate">
            {stadium.capacity}
          </span>
          <span className="text-[9px] font-bold bg-primary/10 text-primary px-1.5 py-0.5 rounded-md whitespace-nowrap">
            {stadium.statYears}
          </span>
        </div>
      </div>
    </button>
  );
});
