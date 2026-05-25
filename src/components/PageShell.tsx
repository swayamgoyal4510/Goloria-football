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

export function Flag({ code, className = "" }: { code: string; className?: string }) {
  // Simple country code chip — replace with images later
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
