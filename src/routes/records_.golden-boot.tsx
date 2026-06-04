import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { Trophy, Medal, Goal, Star } from "lucide-react";
import { getCountryCode } from "@/components/records/RecordCard";

export const Route = createFileRoute("/records_/golden-boot")({
  component: GoldenBootPage,
});

const GOLDEN_BOOT_DATA = [
  { year: 2022, winner: "Kylian Mbappé", country: "France", goals: 8, summary: "Became the second player ever to score a hat-trick in a World Cup final." },
  { year: 2018, winner: "Harry Kane", country: "England", goals: 6, summary: "Led England to the semi-finals, converting three crucial penalties." },
  { year: 2014, winner: "James Rodríguez", country: "Colombia", goals: 6, summary: "Scored the goal of the tournament with a stunning volley against Uruguay." },
  { year: 2010, winner: "Thomas Müller", country: "Germany", goals: 5, assists: 3, summary: "Won the award on the assists tiebreaker over Villa, Sneijder, and Forlán." },
  { year: 2006, winner: "Miroslav Klose", country: "Germany", goals: 5, summary: "Secured the Golden Shoe on home soil, matching his 2002 tally." },
  { year: 2002, winner: "Ronaldo", country: "Brazil", goals: 8, summary: "Broke the 'six-goal curse' with his incredible redemption tournament." },
  { year: 1998, winner: "Davor Šuker", country: "Croatia", goals: 6, summary: "Fired a newly independent Croatia to a stunning third-place finish." },
  { year: 1994, winner: "Hristo Stoichkov", country: "Bulgaria", goals: 6, summary: "Shared the award after leading Bulgaria on a miraculous semi-final run." },
  { year: 1994, winner: "Oleg Salenko", country: "Russia", goals: 6, summary: "Shared the award after scoring a record five goals in a single match against Cameroon." },
  { year: 1990, winner: "Salvatore Schillaci", country: "Italy", goals: 6, summary: "Italia '90's unexpected hero, scoring crucial goals on home soil." },
  { year: 1986, winner: "Gary Lineker", country: "England", goals: 6, summary: "The ultimate poacher, scoring a famous hat-trick against Poland." },
  { year: 1982, winner: "Paolo Rossi", country: "Italy", goals: 6, summary: "Netted a legendary hat-trick against Brazil to secure the Golden Shoe." },
  { year: 1978, winner: "Mario Kempes", country: "Argentina", goals: 6, summary: "Scored twice in the final to secure Argentina's first World Cup." },
  { year: 1974, winner: "Grzegorz Lato", country: "Poland", goals: 7, summary: "The driving force behind Poland's remarkable third-place finish." },
  { year: 1970, winner: "Gerd Müller", country: "West Germany", goals: 10, summary: "Der Bomber struck 10 times in just 6 matches in Mexico." },
  { year: 1966, winner: "Eusébio", country: "Portugal", goals: 9, summary: "The Black Panther dragged Portugal to the semi-finals." },
  { year: 1962, winner: "Garrincha", country: "Brazil", goals: 4, summary: "One of six top scorers, but recognized for carrying Brazil after Pelé's injury." },
  { year: 1958, winner: "Just Fontaine", country: "France", goals: 13, summary: "The unbeatable record: 13 goals in a single World Cup tournament." },
  { year: 1954, winner: "Sándor Kocsis", country: "Hungary", goals: 11, summary: "Averaged over 2 goals per game for the Magical Magyars." },
  { year: 1950, winner: "Ademir", country: "Brazil", goals: 8, summary: "The star of the host nation before the tragic Maracanazo." },
  { year: 1938, winner: "Leônidas", country: "Brazil", goals: 7, summary: "The 'Black Diamond' scored four times in a crazy 6-5 match." },
  { year: 1934, winner: "Oldřich Nejedlý", country: "Czechoslovakia", goals: 5, summary: "The tournament's standout striker, leading his nation to the final." },
  { year: 1930, winner: "Guillermo Stábile", country: "Argentina", goals: 8, summary: "The very first World Cup top scorer." }
];

type SortOption = "year-desc" | "year-asc" | "goals-desc";

function GoldenBootPage() {
  const [sortBy, setSortBy] = useState<SortOption>("year-desc");

  const processedData = useMemo(() => {
    const list = [...GOLDEN_BOOT_DATA];

    list.sort((a, b) => {
      if (sortBy === "year-desc") {
        if (b.year !== a.year) return b.year - a.year;
        return b.goals - a.goals;
      }
      if (sortBy === "year-asc") {
        if (a.year !== b.year) return a.year - b.year;
        return b.goals - a.goals;
      }
      if (sortBy === "goals-desc") {
        if (b.goals !== a.goals) return b.goals - a.goals;
        return b.year - a.year; // Tie-breaker: newer year
      }
      return 0;
    });

    return list;
  }, [sortBy]);

  // Insights
  const highestTotal = "Just Fontaine (13)";
  const lowestTotal = "Garrincha & 5 others (4)";
  const mostNations = "Brazil (6)";

  return (
    <PageShell>
      <PageHeader 
        title="Golden Boot Winners" 
        subtitle="The top goalscorers in World Cup history" 
        hideSeasonSelector 
        backTo="/records" 
      />

      <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground bg-card border border-border-subtle rounded-xl px-3 py-2.5">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Trophy className="w-3.5 h-3.5 text-primary" />
          <span>Highest Total: <span className="font-semibold text-foreground">{highestTotal}</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Medal className="w-3.5 h-3.5 text-orange-500" />
          <span>Lowest Winning Total: <span className="font-semibold text-foreground">{lowestTotal}</span></span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Flag code="BRA" className="!h-3 !w-4 !rounded-[2px]" />
          <span>Most by Nation: <span className="font-semibold text-foreground">{mostNations}</span></span>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(["year-desc", "year-asc", "goals-desc"] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => setSortBy(opt)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold whitespace-nowrap transition-colors ${
              sortBy === opt 
                ? "bg-foreground text-background" 
                : "bg-[var(--card)] border border-border-subtle text-muted-foreground hover:bg-hover hover:text-foreground"
            }`}
          >
            {opt === "year-desc" ? "Newest" : opt === "year-asc" ? "Oldest" : "Most Goals"}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {processedData.map((award, idx) => {
          const code = getCountryCode(award.country);
          return (
            <div key={`${award.year}-${award.winner}`} className="relative rounded-2xl bg-[var(--card)] border border-border-subtle overflow-hidden flex flex-col p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 font-black text-sm shrink-0">
                  {sortBy === "goals-desc" ? `#${idx + 1}` : award.year}
                </div>
                
                <div className="flex-1 min-w-0 pt-0.5">
                  <h2 className="text-base font-bold text-foreground leading-tight truncate">{award.winner}</h2>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Flag code={code} className="!h-3.5 !w-5 !rounded-[2px] object-cover ring-1 ring-border-subtle shrink-0" />
                    <span className="text-xs font-medium text-muted-foreground truncate">{award.country}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-2xl font-black text-foreground leading-none">{award.goals}</div>
                  <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">Goals</div>
                </div>
              </div>

              <div className="mt-auto pt-3 border-t border-border-subtle">
                <p className="text-xs text-foreground/90 leading-snug font-medium mb-1">
                  {award.summary}
                </p>
                {award.assists && (
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-2 flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500" /> Won on tie-breaker ({award.assists} assists)
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
