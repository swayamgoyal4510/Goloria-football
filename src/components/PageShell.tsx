import { memo, type ReactNode, useState } from "react";
import { BottomNav } from "./BottomNav";
import { useSearch, useNavigate, useRouter } from "@tanstack/react-router";
import { Drawer } from "vaul";
import { ChevronDown, CalendarDays, ChevronLeft } from "lucide-react";

import { getFlagUrl, getIsoCode } from "@/lib/flag-mapper";

export function SeasonSelector() {
  const search = useSearch({ strict: false });
  const navigate = useNavigate();
  const currentSeason = (search as any).season || "wc-2022";
  const [open, setOpen] = useState(false);

  const wcYears = [2026, 2022, 2018, 2014, 2010, 2006, 2002, 1998];
  const seasons = wcYears.map(year => ({
    id: `wc-${year}`,
    label: `${year}`
  }));

  const activeLabel = seasons.find((s) => s.id === currentSeason)?.label || "2022";

  return (
    <Drawer.Root open={open} onOpenChange={setOpen}>
      <Drawer.Trigger asChild>
        <button className="flex items-center gap-1.5 rounded-full bg-[var(--card-2)] px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-hover-strong active:scale-95">
          <CalendarDays className="h-3.5 w-3.5 text-foreground" />
          <span>{activeLabel}</span>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/60" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mt-24 flex h-[80vh] flex-col rounded-t-[32px] border-t border-border bg-card">
          <div className="mx-auto mt-4 h-1.5 w-12 shrink-0 rounded-full bg-muted-foreground/30" />
          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-6 pb-12 no-scrollbar">
            <Drawer.Title className="mb-6 text-xl font-bold tracking-tight">
              Select Tournament
            </Drawer.Title>
            <div className="grid grid-cols-1 gap-2.5">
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
                      setOpen(false);
                    }}
                    className={
                      "flex w-full items-center justify-between rounded-2xl px-5 py-4 font-semibold transition-all " +
                      (isActive
                        ? "bg-foreground/5 text-foreground ring-1 ring-gold/40"
                        : "bg-[var(--card-2)] text-foreground hover:bg-hover-strong")
                    }
                  >
                    <span>World Cup {s.label}</span>
                    {isActive && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-background text-primary-foreground text-xs">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[480px] px-5 pt-2 pb-20">{children}</div>
      <BottomNav />
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  hideSeasonSelector = false,
  showBackButton = false,
  fallbackRoute,
}: {
  title: string;
  subtitle?: string;
  hideSeasonSelector?: boolean;
  showBackButton?: boolean;
  fallbackRoute?: string;
}) {
  const router = useRouter();

  const handleBack = () => {
    if (router.history.canGoBack()) {
      router.history.go(-1);
    } else {
      router.navigate({ to: fallbackRoute ?? "/explore" });
    }
  };

  return (
    <header className="mb-3 pt-safe">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBackButton ? (
            <button
              onClick={handleBack}
              className="mr-1 flex h-11 w-11 items-center justify-center rounded-full bg-hover transition-colors hover:bg-hover-strong active:scale-95 shrink-0"
              aria-label="Go back"
            >
              <ChevronLeft className="h-6 w-6 text-foreground" />
            </button>
          ) : (
            <span className="block h-7 w-1 shrink-0 rounded-full bg-foreground text-background" />
          )}
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        </div>
        {!hideSeasonSelector && <SeasonSelector />}
      </div>
      {subtitle && <p className={`mt-0 text-xs text-muted-foreground ${showBackButton ? 'ml-14' : 'ml-4'}`}>{subtitle}</p>}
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
  crest: _crest,
  className = "",
}: {
  code: string;
  crest?: string;
  className?: string;
}) {
  const [errorLevel, setErrorLevel] = useState(0);

  // 1. Resolve ISO code robustly (Explicit Map -> ISO Table -> Slice)
  const iso = getIsoCode(code);
  const label = (code || "?").slice(0, 3).toUpperCase();

  // 2. Build prioritized fallback list
  const localUrl = iso ? `/images/flags/${iso}.svg` : null;
  const cdnUrl = iso ? `https://flagcdn.com/${iso}.svg` : null;
  
  const sources = [localUrl, cdnUrl, _crest].filter(Boolean) as string[];
  const currentSrc = errorLevel < sources.length ? sources[errorLevel] : null;

  if (currentSrc) {
    return (
      <img
        src={currentSrc}
        alt={label}
        className={"h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-border-subtle " + className}
        loading="lazy"
        decoding="async"
        onError={() => setErrorLevel((prev) => prev + 1)}
      />
    );
  }

  // Generic country flag placeholder instead of CSS monogram
  return (
    <div
      aria-label={label}
      className={
        "flex shrink-0 items-center justify-center rounded-full bg-foreground/5 text-muted-foreground ring-1 ring-border-subtle h-10 w-10 " +
        className
      }
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
        <line x1="4" y1="22" x2="4" y2="15"></line>
      </svg>
    </div>
  );
});

export function LoadingBlock({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="glass-card flex items-center justify-center rounded-2xl p-8 text-sm text-muted-foreground">
      <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-foreground text-background" />
      {label}
    </div>
  );
}

export function ErrorBlock({ message }: { message: string }) {
  return (
    <div className="glass-card rounded-2xl p-5 text-sm text-muted-foreground">
      <div className="mb-1 font-semibold text-foreground">Couldn't load live data</div>
      <div className="text-xs">{message}</div>
    </div>
  );
}
