import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { Trophy, Star } from "lucide-react";

export const Route = createFileRoute("/dynasties")({
  component: DynastiesPage,
});

const CHAMPIONS = [
  {
    nation: "Brazil",
    code: "BRA",
    titles: 5,
    years: "1958, 1962, 1970, 1994, 2002",
    appearances: 7,
    records: "Only nation to play in every World Cup",
  },
  {
    nation: "Germany",
    code: "GER",
    titles: 4,
    years: "1954, 1974, 1990, 2014",
    appearances: 8,
    records: "Most top-four finishes (13) in history",
  },
  {
    nation: "Italy",
    code: "ITA",
    titles: 4,
    years: "1934, 1938, 1982, 2006",
    appearances: 6,
    records: "First European nation to win back-to-back titles",
  },
  {
    nation: "Argentina",
    code: "ARG",
    titles: 3,
    years: "1978, 1986, 2022",
    appearances: 6,
    records: "Most penalty shootout victories (6)",
  },
  {
    nation: "France",
    code: "FRA",
    titles: 2,
    years: "1998, 2018",
    appearances: 4,
    records: "Most goals scored by a player in one tournament (Fontaine, 13)",
  },
  {
    nation: "Uruguay",
    code: "URU",
    titles: 2,
    years: "1930, 1950",
    appearances: 2,
    records: "Winners of the inaugural World Cup",
  },
  {
    nation: "England",
    code: "ENG",
    titles: 1,
    years: "1966",
    appearances: 1,
    records: "Only nation to win the final with a hat-trick (Geoff Hurst)",
  },
  {
    nation: "Spain",
    code: "ESP",
    titles: 1,
    years: "2010",
    appearances: 1,
    records: "Fewest goals conceded by a champion (2)",
  }
];

function DynastiesPage() {
  return (
    <PageShell>
      <PageHeader title="Champions" subtitle="The legendary teams that ruled eras" hideSeasonSelector showBackButton />
      
      <div className="flex flex-col gap-4 mt-2">
        {CHAMPIONS.map((champ) => (
          <div key={champ.nation} className="rounded-2xl bg-[var(--card)] border border-border-subtle p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <Flag code={champ.code} className="!h-8 !w-8 !rounded-full shrink-0 shadow-sm" />
                <div>
                  <h2 className="text-lg font-bold text-foreground leading-none">{champ.nation}</h2>
                  <div className="flex items-center gap-1 mt-1 text-gold-text">
                    {Array.from({ length: champ.titles }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                    <span className="text-[11px] font-semibold text-muted-foreground ml-1">
                      {champ.titles} {champ.titles === 1 ? 'Title' : 'Titles'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center rounded-xl bg-[var(--card-2)] px-2.5 py-1 border border-border-subtle text-center">
                <span className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider">Finals</span>
                <span className="text-base font-bold text-foreground leading-none mt-0.5">{champ.appearances}</span>
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-border-subtle">
              <div>
                <div className="text-[9px] font-semibold text-muted-foreground uppercase tracking-widest mb-0.5">Winning Years</div>
                <div className="text-xs font-medium text-foreground">{champ.years}</div>
              </div>
              <div>
                <div className="text-[9px] font-semibold text-muted-foreground uppercase tracking-widest mb-0.5">Historical Record</div>
                <div className="text-xs font-medium text-foreground">{champ.records}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

