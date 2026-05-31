import { memo, type ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { useSearch, useNavigate } from "@tanstack/react-router";

import { getFlagUrl } from "@/lib/flag-mapper";

export function SeasonSelector() {
  const search = useSearch({ strict: false });
  const navigate = useNavigate();
  const currentSeason = (search as any).season || "wc-2022";

  const seasons = [
    { id: "wc-2022", label: "2022" },
    { id: "wc-2018", label: "2018" },
    { id: "wc-2014", label: "2014" },
    { id: "wc-2010", label: "2010" },
    { id: "wc-2006", label: "2006" },
    { id: "wc-2002", label: "2002" },
    { id: "wc-1998", label: "1998" },
  ];

  return (
    <div className="no-scrollbar ml-auto flex gap-2 overflow-x-auto">
      {seasons.map((s) => {
        const isActive = s.id === currentSeason;
        return (
          <button
            key={s.id}
            onClick={() => {
              navigate({
                to: ".",
                search: { season: s.id } as any,
                replace: true,
              });
            }}
            className={
              "shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors " +
              (isActive
                ? "bg-[var(--gold)] text-[var(--primary-foreground)]"
                : "bg-[var(--card-2)] text-muted-foreground")
            }
          >
            {s.label}
          </button>
        );
      })}
    </div>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[480px] px-5 pt-8 pb-32">{children}</div>
      <BottomNav />
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="mb-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className="block h-7 w-1 rounded-full bg-[var(--gold)]" />
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        </div>
        <SeasonSelector />
      </div>
      {subtitle && <p className="mt-2 ml-4 text-sm text-muted-foreground">{subtitle}</p>}
    </header>
  );
}

// Deterministic hue from a string so each team gets a stable accent color
function hueFrom(code: string) {
  let h = 0;
  for (let i = 0; i < code.length; i++) h = (h * 31 + code.charCodeAt(i)) % 360;
  return h;
}

export const Flag = memo(function Flag({
  code,
  // `crest` is accepted for API compatibility but intentionally NOT rendered —
  // we use clean minimal monogram badges instead of official club/federation crests.
  crest: _crest,
  className = "",
}: {
  code: string;
  crest?: string;
  className?: string;
}) {
  const label = (code || "?").slice(0, 3).toUpperCase();
  const flagUrl = getFlagUrl(label);
  
  if (flagUrl) {
    return (
      <img 
        src={flagUrl} 
        alt={label} 
        className={"h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-white/10 " + className} 
      />
    );
  }

  const hue = hueFrom(label);
  const bg = `linear-gradient(135deg, hsl(${hue} 45% 22%), hsl(${(hue + 30) % 360} 50% 14%))`;
  return (
    <div
      aria-label={label}
      className={
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[10px] font-bold tracking-wider text-[var(--gold)] ring-1 ring-[var(--gold)]/25 " +
        className
      }
      style={{ background: bg }}
    >
      {label}
    </div>
  );
});

export function LoadingBlock({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="glass-card flex items-center justify-center rounded-2xl p-8 text-sm text-muted-foreground">
      <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-[var(--gold)]" />
      {label}
    </div>
  );
}

export function ErrorBlock({ message }: { message: string }) {
  return (
    <div className="glass-card rounded-2xl p-5 text-sm text-muted-foreground">
      <div className="mb-1 font-semibold text-[var(--gold)]">Couldn't load live data</div>
      <div className="text-xs">{message}</div>
    </div>
  );
}
