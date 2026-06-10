import { useState, useRef, UIEvent } from "react";
import { HeroMatchCard } from "./HeroMatchCard";
import type { ApiMatch } from "@/lib/football.functions";

interface HeroMatchCarouselProps {
  matches: { match: ApiMatch; type: "live" | "upcoming" | "recent" }[] | null | undefined;
  isLoading?: boolean;
}

export function HeroMatchCarousel({ matches, isLoading }: HeroMatchCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const centerPoint = scrollLeft + container.clientWidth / 2;
    
    const children = Array.from(container.children) as HTMLElement[];
    let closestIndex = 0;
    let closestDistance = Infinity;

    children.forEach((child, index) => {
      const childCenter = child.offsetLeft + child.clientWidth / 2;
      const distance = Math.abs(childCenter - centerPoint);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    if (closestIndex !== activeIndex) {
      setActiveIndex(closestIndex);
    }
  };

  if (isLoading || !matches || matches.length === 0) {
    return (
      <div className="w-full">
        <HeroMatchCard match={null} type={null} isLoading={true} />
      </div>
    );
  }

  // If there's only 1 match, we don't need a carousel layout.
  if (matches.length === 1) {
    return (
      <div className="w-full">
        <HeroMatchCard match={matches[0].match} type={matches[0].type} />
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-3">
      <div 
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-5 px-5 gap-3 w-[calc(100%+2.5rem)]"
        style={{ scrollBehavior: "smooth" }}
      >
        {matches.map((item) => (
          <div key={item.match.id} className="snap-center shrink-0 w-[92%]">
            <HeroMatchCard match={item.match} type={item.type} />
          </div>
        ))}
      </div>
      
      {/* Pagination Indicators */}
      <div className="flex items-center justify-center gap-1.5 mt-1">
        {matches.map((_, idx) => (
          <div 
            key={idx} 
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === activeIndex 
                ? "w-4 bg-primary" 
                : "w-1.5 bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
