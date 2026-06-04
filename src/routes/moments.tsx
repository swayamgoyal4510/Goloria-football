import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ChevronRight } from "lucide-react";

export const Route = createFileRoute("/moments")({
  component: MomentsHub,
});

const ALL_MOMENTS = [
  { id: "hand-of-god", year: "1986", title: "Hand of God", image: "https://upload.wikimedia.org/wikipedia/commons/6/67/Maradona_vs_england.jpg" },
  { id: "goal-of-century", year: "1986", title: "Goal of the Century", image: "/images/historic/wc_1998.jpg" }, // placeholder
  { id: "zidane-headbutt", year: "2006", title: "Zidane Headbutt", image: "https://upload.wikimedia.org/wikipedia/commons/1/19/Zinedine_zidane_wcf_2006-edit.jpg" },
  { id: "iniesta-wins-it", year: "2010", title: "Iniesta Wins It", image: "/images/historic/wc_2010.jpg" },
  { id: "james-breakout", year: "2014", title: "James Rodriguez Breakout", image: "/images/historic/wc_2014.jpg" },
  { id: "messi-lifts-trophy", year: "2022", title: "Messi Lifts The Trophy", image: "https://upload.wikimedia.org/wikipedia/commons/6/65/Argentina_3-3_Francia_-_Copa_Mundial_2022_-_Argentina_campe%C3%B3n.jpg" },
];

function MomentsHub() {
  return (
    <PageShell>
      <PageHeader title="Defining Moments" subtitle="Unforgettable flashes of World Cup brilliance" />
      
      <div className="flex flex-col gap-4 mt-4">
        {ALL_MOMENTS.map((moment) => (
          <Link
            key={moment.id}
            to="/moments/$momentId"
            params={{ momentId: moment.id }}
            className="group relative overflow-hidden rounded-2xl bg-[var(--card)] border border-border-subtle h-[90px] w-full flex items-end"
          >
            <img 
              src={moment.image} 
              alt={moment.title}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10" />
            <div className="relative z-20 p-4 w-full flex justify-between items-center">
              <div>
                <div className="text-lg font-bold text-foreground mb-0.5 leading-tight">{moment.title}</div>
                <div className="text-[12px] font-semibold text-muted-foreground">{moment.year}</div>
              </div>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-hover-strong backdrop-blur-md transition-colors group-hover:bg-hover-strong border border-border-subtle">
                <ChevronRight className="h-4 w-4 text-foreground" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
