import { Link, useRouterState } from "@tanstack/react-router";
import { Home, CalendarDays, Shield, BarChart3, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";
import { ENABLE_KNOCKOUT } from "@/lib/feature-flags";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/matches", label: "Matches", icon: CalendarDays },
  { to: "/teams", label: "Groups", icon: Shield },
  { to: "/stats", label: "Stats", icon: BarChart3 },
  { to: "/bracket", label: "Knockout", icon: GitBranch },
] as const;

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const visibleItems = items.filter(item => ENABLE_KNOCKOUT || item.label !== "Knockout");

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50">
      <div className="mx-auto max-w-[480px] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div
          className="grid rounded-2xl border border-[#38383A] px-2 py-2 backdrop-blur-xl bg-[#1C1C1E]/80"
          style={{
            gridTemplateColumns: `repeat(${visibleItems.length}, minmax(0, 1fr))`,
          }}
        >
          {visibleItems.map(({ to, label, icon: Icon }) => {
            const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
            const content = (
              <div className="flex flex-col items-center gap-1 py-1">
                <Icon
                  className={cn(
                    "h-5 w-5 transition-colors",
                    active ? "text-[var(--gold)]" : "text-muted-foreground",
                  )}
                  strokeWidth={active ? 2.4 : 1.8}
                />
                <span
                  className={cn(
                    "text-xs font-medium tracking-wide",
                    active ? "text-[var(--gold)]" : "text-muted-foreground",
                  )}
                >
                  {label}
                </span>
              </div>
            );
            return (
              <Link
                key={to}
                to={to}
                preload="intent"
                className="flex items-center justify-center"
              >
                {content}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
