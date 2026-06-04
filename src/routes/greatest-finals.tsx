import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Flag } from "@/components/PageShell";
import { Trophy } from "lucide-react";

export const Route = createFileRoute("/greatest-finals")({
  component: GreatestFinalsHub,
});

const FINALS = [
  {
    year: "2022",
    score: "Argentina 3-3 France (4-2 pens)",
    team1: "Argentina",
    team2: "France",
    team1Code: "ARG",
    team2Code: "FRA",
    moments: "Mbappé hat-trick, Messi brace, Martinez 120th min save.",
    significance: "Crowned Messi's career and is widely considered the greatest final ever played.",
  },
  {
    year: "2018",
    score: "France 4-2 Croatia",
    team1: "France",
    team2: "Croatia",
    team1Code: "FRA",
    team2Code: "CRO",
    moments: "Mandžukić own goal, Mbappé stunner, Lloris mistake.",
    significance: "Highest-scoring final since 1966, establishing France's modern dominance.",
  },
  {
    year: "2014",
    score: "Germany 1-0 Argentina (a.e.t)",
    team1: "Germany",
    team2: "Argentina",
    team1Code: "GER",
    team2Code: "ARG",
    moments: "Götze's 113th-minute volley, Higuaín missed chance.",
    significance: "First European team to win a World Cup in the Americas.",
  },
  {
    year: "2006",
    score: "Italy 1-1 France (5-3 pens)",
    team1: "Italy",
    team2: "France",
    team1Code: "ITA",
    team2Code: "FRA",
    moments: "Zidane's panenka, Zidane's headbutt on Materazzi, Grosso's winning penalty.",
    significance: "The shocking end to Zidane's legendary career on the biggest stage.",
  },
  {
    year: "1998",
    score: "France 3-0 Brazil",
    team1: "France",
    team2: "Brazil",
    team1Code: "FRA",
    team2Code: "BRA",
    moments: "Zidane's two headers, Ronaldo's mysterious pre-match illness.",
    significance: "France wins their first-ever World Cup on home soil.",
  },
  {
    year: "1986",
    score: "Argentina 3-2 West Germany",
    team1: "Argentina",
    team2: "West Germany",
    team1Code: "ARG",
    team2Code: "GER",
    moments: "Burruchaga's 84th-minute winner after Germany came back from 2-0 down.",
    significance: "Cemented Diego Maradona as arguably the greatest player of all time.",
  },
  {
    year: "1970",
    score: "Brazil 4-1 Italy",
    team1: "Brazil",
    team2: "Italy",
    team1Code: "BRA",
    team2Code: "ITA",
    moments: "Pelé's header, Carlos Alberto's iconic team goal.",
    significance: "Brazil wins the Jules Rimet trophy outright and establishes 'The Beautiful Game'.",
  },
  {
    year: "1966",
    score: "England 4-2 West Germany (a.e.t)",
    team1: "England",
    team2: "West Germany",
    team1Code: "ENG",
    team2Code: "GER",
    moments: "Geoff Hurst's hat-trick, the 'Wembley Goal' controversy.",
    significance: "England's only World Cup victory, famously commentated 'They think it's all over'.",
  },
  {
    year: "1954",
    score: "West Germany 3-2 Hungary",
    team1: "West Germany",
    team2: "Hungary",
    team1Code: "GER",
    team2Code: "HUN",
    moments: "Rahn's 84th-minute winner, known as 'The Miracle of Bern'.",
    significance: "One of the greatest upsets in football history over the 'Mighty Magyars'.",
  },
  {
    year: "1950",
    score: "Uruguay 2-1 Brazil",
    team1: "Uruguay",
    team2: "Brazil",
    team1Code: "URU",
    team2Code: "BRA",
    moments: "Ghiggia's 79th-minute winner silencing the Maracanã.",
    significance: "Known as the 'Maracanazo', traumatizing Brazilian football for a generation.",
  }
];

function FinalCard({ final }: { final: typeof FINALS[0] }) {
  return (
    <div className="rounded-2xl bg-[var(--card)] border border-border-subtle overflow-hidden shadow-sm flex flex-col">
      <div className="relative h-28 w-full overflow-hidden bg-gradient-to-br from-zinc-800 to-black flex items-center justify-between px-8">
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <Trophy className="w-32 h-32 text-gold-text" strokeWidth={0.5} />
        </div>

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent opacity-50" />

        <div className="relative z-10 flex flex-col items-center">
          <Flag code={final.team1Code} className="!w-10 !h-10 shadow-xl ring-2 ring-white/10" />
          <span className="mt-1.5 text-[9px] font-black text-white uppercase tracking-widest">{final.team1}</span>
        </div>

        <div className="relative z-10 flex flex-col items-center pb-2">
          <span className="text-gold/50 text-[9px] font-bold tracking-widest uppercase mb-0.5">Final</span>
          <span className="text-3xl font-black text-gold-text leading-none">{final.year}</span>
          <span className="text-muted-foreground/50 text-[10px] font-black mt-1 uppercase">VS</span>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <Flag code={final.team2Code} className="!w-10 !h-10 shadow-xl ring-2 ring-white/10" />
          <span className="mt-1.5 text-[9px] font-black text-white uppercase tracking-widest">{final.team2}</span>
        </div>
      </div>

      <div className="p-3.5 space-y-2.5 bg-[var(--card)]">
        <div className="mb-1.5 flex items-center justify-between">
          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-text" /> Final Score
          </div>
          <div className="text-lg font-black text-foreground leading-none tracking-tight">{final.score}</div>
        </div>

        <div className="pt-2.5 border-t border-border-subtle">
          <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> Key Moments
          </h4>
          <p className="text-xs text-foreground font-medium truncate">{final.moments}</p>
        </div>

        <div>
          <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> Historical Significance
          </h4>
          <p className="text-xs text-foreground/90 line-clamp-2 leading-snug">{final.significance}</p>
        </div>
      </div>
    </div>
  );
}

function GreatestFinalsHub() {
  return (
    <PageShell>
      <PageHeader title="Greatest Finals" subtitle="Legendary World Cup finals that captivated the world" hideSeasonSelector backTo="/" />

      <div className="flex flex-col gap-4 mt-4">
        {FINALS.map((final) => (
          <FinalCard key={final.year} final={final} />
        ))}
      </div>
    </PageShell>
  );
}
