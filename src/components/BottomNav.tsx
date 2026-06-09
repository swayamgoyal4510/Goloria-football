import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Newspaper, Shield, BarChart3, GitBranch, Search, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { ENABLE_KNOCKOUT } from "@/lib/feature-flags";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/explore", label: "Explore", icon: Search },
  { to: "/news", label: "News", icon: Newspaper },
  { to: "/more", label: "More", icon: Menu },
  { to: "/bracket", label: "Knockout", icon: GitBranch },
] as const;

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const visibleItems = items.filter(item => ENABLE_KNOCKOUT || item.label !== "Knockout");

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 bg-background/85 dark:bg-[#111111]/85 backdrop-blur-md border-t border-border-subtle">
      <div className="mx-auto max-w-[480px] pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div
          className="grid px-2 pt-2 pb-1"
          style={{
            gridTemplateColumns: `repeat(${visibleItems.length}, minmax(0, 1fr))`,
          }}
        >
          {visibleItems.map(({ to, label, icon: Icon }) => {
            const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
            const content = (
              <div className="flex flex-col items-center gap-0.5 py-0.5">
                <Icon
                  className={cn(
                    "h-[22px] w-[22px] transition-colors",
                    active ? "text-foreground" : "text-muted-foreground",
                  )}
                  strokeWidth={active ? 2.4 : 1.8}
                />
                <span
                  className={cn(
                    "text-[10px] font-medium tracking-wide",
                    active ? "text-foreground" : "text-muted-foreground",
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
