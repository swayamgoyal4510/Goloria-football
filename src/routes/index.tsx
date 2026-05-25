import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell, Clock, MapPin, ChevronRight, TrendingUp, AlertCircle } from "lucide-react";
import { PageShell, Flag } from "@/components/PageShell";

export const Route = createFileRoute("/")({ component: Home });

const upcoming = [
  { home: "France", homeCode: "FR", away: "Germany", awayCode: "DE", time: "Wed, 5:00 PM", venue: "SoFi Stadium" },
  { home: "Spain", homeCode: "ES", away: "Italy", awayCode: "IT", time: "Thu, 2:30 PM", venue: "Rose Bowl" },
];

const news = [
  { tag: "Squad News", time: "2 hours ago", title: "Brazil announces final 26-man squad" },
  { tag: "Exclusive", time: "5 hours ago", title: "Messi declares 2026 will be his last World Cup" },
];

const watch = [
  { num: 7, name: "Vinícius Jr.", country: "Brazil" },
  { num: 10, name: "Mbappé", country: "France" },
  { num: 9, name: "Haaland", country: "Norway" },
];

function Home() {
  return (
    <PageShell>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-1 block h-9 w-1 rounded-full bg-[var(--gold)]" />
          <div>
            <h1 className="text-[28px] leading-tight font-bold">World Cup 2026</h1>
            <p className="mt-1 text-sm text-muted-foreground">USA · Canada · Mexico</p>
          </div>
        </div>
        <button className="rounded-full p-2 text-muted-foreground hover:text-foreground">
          <Bell className="h-5 w-5" />
        </button>
      </div>

      {/* Featured Match */}
      <section className="glass-card rounded-2xl p-5 mb-7">
        <div className="flex items-center gap-2 mb-5">
          <span className="rounded-full bg-[var(--gold)] px-3 py-1 text-[11px] font-bold tracking-wider text-[var(--primary-foreground)]">
            FEATURED
          </span>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            Tomorrow, 3:00 PM EST
          </div>
        </div>
        <div className="grid grid-cols-3 items-center">
          <div className="flex flex-col items-center gap-2">
            <Flag code="BR" className="!h-16 !w-16 text-base" />
            <div className="text-center">
              <div className="font-bold">Brazil</div>
              <div className="text-xs text-muted-foreground">5x Champion</div>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs font-semibold text-muted-foreground">VS</span>
            <div className="mt-1 h-0.5 w-10 rounded-full bg-[var(--gold)]" />
          </div>
          <div className="flex flex-col items-center gap-2">
            <Flag code="AR" className="!h-16 !w-16 text-base" />
            <div className="text-center">
              <div className="font-bold">Argentina</div>
              <div className="text-xs text-muted-foreground">3x Champion</div>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            MetLife Stadium, New Jersey
          </div>
          <ChevronRight className="h-4 w-4 text-[var(--gold)]" />
        </div>
      </section>

      {/* Upcoming */}
      <SectionTitle>Upcoming Matches</SectionTitle>
      <div className="space-y-3 mb-7">
        {upcoming.map((m) => (
          <Link
            key={m.home}
            to="/matches"
            className="glass-card-soft flex items-center justify-between rounded-2xl px-4 py-4"
          >
            <div>
              <div className="flex items-center gap-2 text-base">
                <span className="text-[11px] font-semibold text-muted-foreground">
                  {m.homeCode}
                </span>
                <span className="font-semibold">{m.home}</span>
                <span className="text-xs text-muted-foreground">vs</span>
                <span className="text-[11px] font-semibold text-muted-foreground">
                  {m.awayCode}
                </span>
                <span className="font-semibold">{m.away}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {m.time}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {m.venue}
                </span>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        ))}
      </div>

      {/* Latest News */}
      <SectionTitle>Latest News</SectionTitle>
      <div className="space-y-3 mb-7">
        {news.map((n) => (
          <article key={n.title} className="glass-card-soft rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="rounded-md bg-black/40 px-2 py-1 text-[11px] font-semibold text-[var(--gold)]">
                {n.tag}
              </span>
              <span className="text-xs text-muted-foreground">{n.time}</span>
            </div>
            <h3 className="text-[15px] font-bold leading-snug">{n.title}</h3>
          </article>
        ))}
      </div>

      {/* Players to Watch */}
      <SectionTitle icon={<TrendingUp className="h-4 w-4 text-[var(--gold)]" />}>
        Players to Watch
      </SectionTitle>
      <div className="mb-7 grid grid-cols-3 gap-3">
        {watch.map((p) => (
          <div key={p.name} className="glass-card-soft rounded-2xl p-3 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--gold)] text-[var(--primary-foreground)] text-lg font-bold">
              {p.num}
            </div>
            <div className="mt-2 text-sm font-semibold">{p.name}</div>
            <div className="text-[11px] text-muted-foreground">{p.country}</div>
          </div>
        ))}
      </div>

      {/* Injury Updates */}
      <SectionTitle icon={<AlertCircle className="h-4 w-4 text-[var(--gold)]" />}>
        Injury Updates
      </SectionTitle>
      <div className="glass-card-soft flex items-center justify-between rounded-2xl p-4">
        <div>
          <div className="font-bold">Neymar Jr.</div>
          <div className="text-xs text-muted-foreground">Brazil</div>
          <div className="text-xs text-muted-foreground">Ankle strain</div>
        </div>
        <span className="rounded-full bg-black/40 px-3 py-1 text-[11px] font-semibold text-[var(--gold)]">
          Doubtful
        </span>
      </div>
    </PageShell>
  );
}

function SectionTitle({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center gap-2">
      {icon}
      <h2 className="text-lg font-bold">{children}</h2>
    </div>
  );
}
