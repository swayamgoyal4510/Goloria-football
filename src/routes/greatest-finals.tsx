import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/greatest-finals")({
  component: GreatestFinalsHub,
});

const FINALS = [
  { year: "2022", title: "Argentina vs France", desc: "The greatest final ever played, ending in penalties.", image: "https://upload.wikimedia.org/wikipedia/commons/6/65/Argentina_3-3_Francia_-_Copa_Mundial_2022_-_Argentina_campe%C3%B3n.jpg" },
  { year: "2014", title: "Germany vs Argentina", desc: "Götze's extra-time winner seals it.", image: "/images/historic/wc_2014.jpg" },
  { year: "2006", title: "Italy vs France", desc: "A dramatic night in Berlin that ended in penalties.", image: "/images/historic/wc_2006.jpg" },
  { year: "1998", title: "Brazil vs France", desc: "Zidane's double stuns the defending champions.", image: "/images/historic/wc_1998.jpg" },
  { year: "1970", title: "Brazil vs Italy", desc: "Pelé and the beautiful team.", image: "https://upload.wikimedia.org/wikipedia/commons/4/43/Sele%C3%A7%C3%A3o_Brasileira_em_1970.jpg" },
  { year: "1966", title: "England vs West Germany", desc: "They think it's all over...", image: "/images/historic/wc_2010.jpg" }, // placeholder fallback
];

function GreatestFinalsHub() {
  return (
    <PageShell>
      <PageHeader title="Greatest Finals" subtitle="The matches that defined generations" />
      
      <div className="flex flex-col gap-5 mt-4">
        {FINALS.map((final) => (
          <Link
            key={final.year}
            to="/journey/$year"
            params={{ year: final.year }}
            className="group relative block overflow-hidden rounded-3xl bg-[#111111] border border-white/5 aspect-[21/9] w-full"
          >
            <img 
              src={final.image} 
              alt={final.title}
              className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10" />
            
            <div className="relative z-20 flex h-full flex-col justify-end p-5">
              <div className="text-[11px] font-bold tracking-widest text-muted-foreground mb-1">
                {final.year} FINAL
              </div>
              <h2 className="text-2xl font-bold text-white mb-1 leading-tight">{final.title}</h2>
              <p className="text-xs text-muted-foreground font-medium">
                {final.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
