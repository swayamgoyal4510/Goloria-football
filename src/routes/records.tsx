import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ChevronRight, Trophy, Star, Shield, Clock, UserPlus, UserMinus, Award, Zap } from "lucide-react";

export const Route = createFileRoute("/records")({
  component: RecordsHub,
});

const RECORD_CATEGORIES = [
  { id: "top-scorers", title: "Top Scorers", icon: <Award className="w-5 h-5" />, color: "text-amber-500", bg: "bg-amber-500/10" },
  { id: "most-assists", title: "Most Assists", icon: <Zap className="w-5 h-5" />, color: "text-blue-500", bg: "bg-blue-500/10" },
  { id: "golden-ball", title: "Golden Ball Winners", icon: <Star className="w-5 h-5" />, color: "text-foreground", bg: "bg-foreground/5" },
  { id: "golden-boot", title: "Golden Boot Winners", icon: <Trophy className="w-5 h-5" />, color: "text-orange-500", bg: "bg-orange-500/10" },
  { id: "golden-glove", title: "Golden Glove Winners", icon: <Shield className="w-5 h-5" />, color: "text-zinc-300", bg: "bg-zinc-500/10" },
  { id: "most-appearances", title: "Most Appearances", icon: <Clock className="w-5 h-5" />, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { id: "clean-sheets", title: "Most Clean Sheets", icon: <Shield className="w-5 h-5" />, color: "text-teal-500", bg: "bg-teal-500/10" },
  { id: "fastest-goals", title: "Fastest Goals", icon: <Zap className="w-5 h-5" />, color: "text-red-500", bg: "bg-red-500/10" },
  { id: "youngest-players", title: "Youngest Players", icon: <UserMinus className="w-5 h-5" />, color: "text-pink-500", bg: "bg-pink-500/10" },
  { id: "oldest-players", title: "Oldest Players", icon: <UserPlus className="w-5 h-5" />, color: "text-purple-500", bg: "bg-purple-500/10" },
  { id: "most-decorated", title: "Most Decorated Players", icon: <Award className="w-5 h-5" />, color: "text-foreground", bg: "bg-foreground/5" },
];

function RecordsHub() {
  return (
    <PageShell>
      <PageHeader title="Records" subtitle="The history book of football" hideSeasonSelector showBackButton />
      
      <div className="bg-card rounded-3xl overflow-hidden mt-4 border border-border-subtle">
        {RECORD_CATEGORIES.map((cat, idx) => {
          // Determine the correct route
          let routePath = "/records";
          if (cat.id === "top-scorers") routePath = "/records/top-scorers";
          if (cat.id === "most-assists") routePath = "/records/most-assists";
          if (cat.id === "most-appearances") routePath = "/records/most-appearances";
          if (cat.id === "clean-sheets") routePath = "/records/clean-sheets";
          if (cat.id === "most-decorated") routePath = "/records/most-decorated";
          if (cat.id === "golden-ball") routePath = "/records/golden-ball";
          if (cat.id === "golden-boot") routePath = "/records/golden-boot";
          if (cat.id === "fastest-goals") routePath = "/records/fastest-goals";
          if (cat.id === "youngest-players") routePath = "/records/youngest-players";
          if (cat.id === "oldest-players") routePath = "/records/oldest-players";
          if (cat.id === "golden-glove") routePath = "/records/golden-glove";

          return (
            <Link
              key={cat.id}
              to={routePath}
              className={`flex items-center px-4 py-3.5 transition-colors active:bg-hover ${
              idx !== RECORD_CATEGORIES.length - 1 ? 'border-b border-border-subtle' : ''
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-4 shrink-0 ${cat.bg} ${cat.color}`}>
              {cat.icon}
            </div>
            <div className="flex-1">
              <span className="text-[15px] font-medium text-foreground">{cat.title}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
          </Link>
          );
        })}
      </div>
    </PageShell>
  );
}

