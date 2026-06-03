import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { Trophy } from "lucide-react";

export const Route = createFileRoute("/top-scorers")({
  component: TopScorersPage,
});

const SCORERS = [
  {
    name: "Miroslav Klose",
    initials: "MK",
    goals: 16,
    matches: 24,
    gpg: 0.67,
    country: "Germany",
    code: "GER",
    tournaments: "2002, 2006, 2010, 2014",
    profile: "The ultimate tournament player. Klose broke the all-time scoring record in 2014, lifting the trophy in his final World Cup.",
  },
  {
    name: "Ronaldo Nazário",
    initials: "RN",
    goals: 15,
    matches: 19,
    gpg: 0.79,
    country: "Brazil",
    code: "BRA",
    tournaments: "1994, 1998, 2002, 2006",
    profile: "'O Fenômeno' terrified defenses with his pace and finishing, famously scoring 8 goals to lead Brazil to victory in 2002.",
  },
  {
    name: "Gerd Müller",
    initials: "GM",
    goals: 14,
    matches: 13,
    gpg: 1.08,
    country: "West Germany",
    code: "GER",
    tournaments: "1970, 1974",
    profile: "An absolute scoring machine. Müller scored an astonishing 10 goals in 1970 and hit the tournament-winning goal in the 1974 final.",
  },
  {
    name: "Just Fontaine",
    initials: "JF",
    goals: 13,
    matches: 6,
    gpg: 2.17,
    country: "France",
    code: "FRA",
    tournaments: "1958",
    profile: "Holds the seemingly unbreakable record of scoring 13 goals in a single World Cup tournament (1958).",
  },
  {
    name: "Lionel Messi",
    initials: "LM",
    goals: 13,
    matches: 26,
    gpg: 0.50,
    country: "Argentina",
    code: "ARG",
    tournaments: "2006, 2010, 2014, 2018, 2022",
    profile: "Crowned his legendary career by scoring 7 goals in 2022, becoming the first player to score in every knockout stage round.",
  },
  {
    name: "Pelé",
    initials: "PE",
    goals: 12,
    matches: 14,
    gpg: 0.86,
    country: "Brazil",
    code: "BRA",
    tournaments: "1958, 1962, 1966, 1970",
    profile: "The king of football. Burst onto the scene as a 17-year-old in 1958 and remains the only player to win three World Cups.",
  }
];

function TopScorersPage() {
  return (
    <PageShell>
      <PageHeader title="All-Time Top Scorers" subtitle="The greatest goalscorers in World Cup history" hideSeasonSelector backTo="/" />
      
      <div className="flex flex-col gap-4 mt-2">
        {SCORERS.map((player, index) => (
          <div key={player.name} className="relative rounded-2xl bg-[var(--card)] border border-border-subtle overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -z-10" />
            <div className="p-3.5">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 border border-border-subtle shadow-sm font-black text-base text-white">
                  {player.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-base font-bold text-foreground leading-tight truncate">{player.name}</h2>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Flag code={player.code} className="!h-3.5 !w-5 !rounded-[2px] object-cover ring-1 ring-border-subtle shrink-0" />
                    <span className="text-xs font-medium text-muted-foreground truncate">{player.country}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-2xl font-black text-foreground leading-none">{player.goals}</div>
                  <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">Goals</div>
                </div>
              </div>
              
              <div className="flex gap-2 mb-3">
                <div className="flex-1 rounded-lg bg-[var(--card-2)] p-1.5 text-center border border-border-subtle">
                  <div className="text-xs font-bold text-foreground">{player.matches}</div>
                  <div className="text-[9px] font-medium text-muted-foreground uppercase mt-0.5">Matches</div>
                </div>
                <div className="flex-1 rounded-lg bg-[var(--card-2)] p-1.5 text-center border border-border-subtle">
                  <div className="text-xs font-bold text-foreground">{player.gpg}</div>
                  <div className="text-[9px] font-medium text-muted-foreground uppercase mt-0.5">Per Game</div>
                </div>
                <div className="flex-1 rounded-lg bg-[var(--card-2)] p-1.5 text-center border border-border-subtle">
                  <div className="text-xs font-bold text-foreground">{player.tournaments.split(',').length}</div>
                  <div className="text-[9px] font-medium text-muted-foreground uppercase mt-0.5">Tourneys</div>
                </div>
              </div>

              <div className="pt-2 border-t border-border-subtle">
                <p className="text-xs text-foreground/90 leading-snug font-medium line-clamp-2 mb-2">
                  {player.profile}
                </p>
                <div className="flex flex-wrap gap-1">
                  {player.tournaments.split(', ').map(year => (
                    <span key={year} className="inline-flex items-center px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[9px] font-bold">
                      {year}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
