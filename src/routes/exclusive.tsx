import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Target, Users, BarChart3, Sparkles } from "lucide-react";

export const Route = createFileRoute("/exclusive")({
  component: ExclusivePage,
});

function ExclusivePage() {
  return (
    <PageShell>
      <PageHeader title="Exclusive" subtitle="Premium Experience" showBackButton hideSeasonSelector />

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-[#111111] border border-purple-500/20 mb-8 p-8 flex flex-col items-center text-center shadow-[0_0_40px_-15px_rgba(168,85,247,0.15)]">
        {/* Subtle background glow */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="inline-flex items-center justify-center gap-2 bg-purple-500/10 border border-purple-500/20 px-4 py-1.5 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-[11px] font-bold text-purple-400 uppercase tracking-[0.2em]">Premium Hub</span>
          </div>
          
          <h1 className="text-3xl font-black text-white mb-4 tracking-tight">EXCLUSIVE</h1>
          <p className="text-white/70 text-sm font-medium leading-relaxed max-w-[260px] mx-auto">
            Compete with football fans around the world and your friends.
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="flex flex-col gap-4 mb-10">
        
        {/* 1. Match Predictor */}
        <div className="relative overflow-hidden rounded-[24px] bg-[#111111] border border-white/5 p-6 transition-transform hover:scale-[1.01]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none -mr-10 -mt-10" />
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
              <Target className="w-5 h-5 text-purple-400" />
            </div>
            <h2 className="text-lg font-bold text-white">Match Predictor</h2>
          </div>
          <ul className="space-y-2">
            <li className="flex items-center gap-3 text-sm text-white/60">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" /> Predict match results.
            </li>
            <li className="flex items-center gap-3 text-sm text-white/60">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" /> Earn points.
            </li>
            <li className="flex items-center gap-3 text-sm text-white/60">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" /> Track accuracy.
            </li>
          </ul>
        </div>

        {/* 2. Private Leagues */}
        <div className="relative overflow-hidden rounded-[24px] bg-[#111111] border border-white/5 p-6 transition-transform hover:scale-[1.01]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none -mr-10 -mt-10" />
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-purple-400" />
            </div>
            <h2 className="text-lg font-bold text-white">Private Leagues</h2>
          </div>
          <ul className="space-y-2">
            <li className="flex items-center gap-3 text-sm text-white/60">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" /> Create leagues.
            </li>
            <li className="flex items-center gap-3 text-sm text-white/60">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" /> Invite friends.
            </li>
            <li className="flex items-center gap-3 text-sm text-white/60">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" /> Compete during the World Cup.
            </li>
          </ul>
        </div>

        {/* 3. Global Leaderboard */}
        <div className="relative overflow-hidden rounded-[24px] bg-[#111111] border border-white/5 p-6 transition-transform hover:scale-[1.01]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none -mr-10 -mt-10" />
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
              <BarChart3 className="w-5 h-5 text-purple-400" />
            </div>
            <h2 className="text-lg font-bold text-white">Global Leaderboard</h2>
          </div>
          <ul className="space-y-2">
            <li className="flex items-center gap-3 text-sm text-white/60">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" /> Compare your prediction performance.
            </li>
            <li className="flex items-center gap-3 text-sm text-white/60">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" /> Climb the rankings.
            </li>
            <li className="flex items-center gap-3 text-sm text-white/60">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" /> Compete against the community.
            </li>
          </ul>
        </div>

      </section>

      {/* Footer Section */}
      <footer className="text-center py-6 border-t border-white/10">
        <p className="text-xs text-white/40 uppercase tracking-widest font-bold">
          More exclusive features coming soon.
        </p>
      </footer>
    </PageShell>
  );
}
