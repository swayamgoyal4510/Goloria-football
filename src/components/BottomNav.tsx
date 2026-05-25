import { Link, useRouterState } from "@tanstack/react-router";
import { Home, CalendarDays, Shield, BarChart3, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/matches", label: "Matches", icon: CalendarDays },
  { to: "/teams", label: "Teams", icon: Shield },
  { to: "/stats", label: "Stats", icon: BarChart3 },
  { to: "/more", label: "More", icon: MoreHorizontal },
] as const;

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="fixed bottom-0 inset-x-0 z-50">
      <div className="mx-auto max-w-[480px] px-3 pb-3">
        <div
          className="grid grid-cols-5 rounded-2xl border border-white/5 px-2 py-2"
          style={{
            background: "rgba(16,24,38,0.92)",
            backdropFilter: "blur(18px)",
            boxShadow: "0 -6px 24px rgba(0,0,0,0.5)",
          }}
        >
          {items.map(({ to, label, icon: Icon }) => {
            const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
            const disabled = to === "/more";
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
                    "text-[10px] font-medium tracking-wide",
                    active ? "text-[var(--gold)]" : "text-muted-foreground",
                  )}
                >
                  {label}
                </span>
              </div>
            );
            if (disabled)
              return (
                <button key={to} className="opacity-80" disabled>
                  {content}
                </button>
              );
            return (
              <Link key={to} to={to} className="flex items-center justify-center">
                {content}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
