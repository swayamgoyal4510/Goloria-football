import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ChevronRight } from "lucide-react";
import { 
  HandOfGodIcon, 
  ZidaneIcon, 
  GoalOfCenturyIcon, 
  IniestaIcon, 
  JamesRodriguezIcon, 
  MessiTrophyIcon 
} from "@/components/moment-icons";

export const Route = createFileRoute("/moments")({
  component: MomentsHub,
});

const PURPLE_GRADIENT = "linear-gradient(135deg, #111116 20%, #2b1b42 100%)";
const NAVY_GRADIENT = "linear-gradient(135deg, #0f121a 20%, #15223e 100%)";

const ALL_MOMENTS = [
  { id: "hand-of-god", year: "1986", title: "Hand of God", Icon: HandOfGodIcon, gradient: PURPLE_GRADIENT },
  { id: "goal-of-century", year: "1986", title: "Goal of the Century", Icon: GoalOfCenturyIcon, gradient: NAVY_GRADIENT },
  { id: "zidane-headbutt", year: "2006", title: "Zidane Headbutt", Icon: ZidaneIcon, gradient: PURPLE_GRADIENT },
  { id: "iniesta-wins-it", year: "2010", title: "Iniesta Wins It", Icon: IniestaIcon, gradient: NAVY_GRADIENT },
  { id: "james-breakout", year: "2014", title: "James Rodriguez Breakout", Icon: JamesRodriguezIcon, gradient: PURPLE_GRADIENT },
  { id: "messi-lifts-trophy", year: "2022", title: "Messi Lifts The Trophy", Icon: MessiTrophyIcon, gradient: NAVY_GRADIENT },
];

function MomentsHub() {
  return (
    <PageShell>
      <PageHeader title="Defining Moments" subtitle="Unforgettable flashes of World Cup brilliance" showBackButton hideSeasonSelector />

      <div className="flex flex-col gap-4 mt-4">
        {ALL_MOMENTS.map((moment) => (
          <Link
            key={moment.id}
            to="/moments/$momentId"
            params={{ momentId: moment.id }}
            className="group relative overflow-hidden rounded-2xl border border-border-subtle h-[72px] w-full flex items-center transition-transform active:scale-[0.98]"
            style={{ background: moment.gradient }}
          >
            {/* The illustration */}
            <div className="absolute right-2 top-0 bottom-0 flex items-center justify-end opacity-90 group-hover:opacity-100 transition-opacity">
              <moment.Icon size={96} className="text-white/85" />
            </div>

            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent pointer-events-none" />

            <div className="relative z-20 px-4 w-full flex justify-between items-center">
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
    </PageShell>
  );
}
