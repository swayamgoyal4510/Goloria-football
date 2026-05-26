import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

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
      <div className="flex items-center gap-3">
        <span className="block h-7 w-1 rounded-full bg-[var(--gold)]" />
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      </div>
      {subtitle && <p className="mt-2 ml-4 text-sm text-muted-foreground">{subtitle}</p>}
    </header>
  );
}

export function Flag({
  code,
  crest,
  className = "",
}: {
  code: string;
  crest?: string;
  className?: string;
}) {
  if (crest) {
    return (
      <div
        className={
          "flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[var(--card-2)] p-1.5 " +
          className
        }
      >
        <img
          src={crest}
          alt={code}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }
  return (
    <div
      className={
        "flex h-10 w-10 items-center justify-center rounded-full bg-[var(--card-2)] text-xs font-bold tracking-wider text-muted-foreground " +
        className
      }
    >
      {code}
    </div>
  );
}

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
