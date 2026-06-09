import { BracketTree as BracketTreeType, BracketNode } from "@/lib/bracket-progression";
import { formatKickoffShort } from "@/lib/match-display";
import { formatStage, KnockoutStage, formatTeamPlaceholder } from "@/lib/wc.constants";
import { Trophy } from "lucide-react";
import { Flag } from "@/components/PageShell";
import { useState } from "react";

export function BracketTree({ tree }: { tree: BracketTreeType }) {
  return (
    <>
      <div className="md:hidden">
        <MobileBracketTabs tree={tree} />
      </div>
      <div className="hidden md:block">
        <DesktopBracketTree tree={tree} />
      </div>
    </>
  );
}

// ------------------------------------------------------------------
// MOBILE VERTICAL TABS
// ------------------------------------------------------------------

function MobileBracketTabs({ tree }: { tree: BracketTreeType }) {
  const [activeTab, setActiveTab] = useState(tree.columns[0].stage);
  const activeColumn = tree.columns.find((c) => c.stage === activeTab) || tree.columns[0];

  return (
    <div className="flex flex-col gap-4">
      {/* Sticky Top Tab Navigation */}
      <div className="sticky top-0 z-20 flex overflow-x-auto no-scrollbar border-b border-border bg-background/80 backdrop-blur-md">
        {tree.columns.map((col) => (
          <button
            key={col.stage}
            onClick={() => setActiveTab(col.stage)}
            className={`whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === col.stage
                ? "border-b-2 border-foreground text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {formatStage(col.stage)}
          </button>
        ))}
      </div>

      {/* Vertical Match List with fade-in key reset */}
      <div key={activeColumn.stage} className="flex flex-col gap-3 px-4 pb-8 animate-in fade-in duration-500">
        {activeColumn.nodes.map((node, nodeIdx) => (
          <MobileMatchCard key={nodeIdx} node={node} nodeIdx={nodeIdx} stage={activeColumn.stage} />
        ))}
      </div>
    </div>
  );
}

function MobileMatchCard({
  node,
  nodeIdx,
  stage,
}: {
  node: BracketNode;
  nodeIdx: number;
  stage: KnockoutStage;
}) {
  const m = node.match;

  let progressionText = "";
  if (stage !== "FINAL") {
    const nextStage =
      stage === "ROUND_OF_32" ? "Round of 16" :
      stage === "ROUND_OF_16" ? "Quarter-Final" :
      stage === "QUARTER_FINALS" ? "Semi-Final" : "Final";
    const nextMatchNum = Math.floor(nodeIdx / 2) + 1;
    progressionText = `Winner advances to ${nextStage} ${nextStage !== "Final" ? nextMatchNum : ""}`.trim();
  } else {
    progressionText = "Tournament Winner";
  }

  return (
    <div className="glass-card rounded-xl border border-border-subtle bg-card p-3 shadow-sm select-none [-webkit-tap-highlight-color:transparent]">
      {m ? (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Flag code={m.homeTeam.tla} crest={m.homeTeam.crest} className="!h-6 !w-6" />
              <span className="font-semibold text-sm">{formatTeamPlaceholder(m.homeTeam.shortName)}</span>
            </div>
            <span className="text-sm font-bold tabular-nums">{m.score.fullTime.home ?? "-"}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Flag code={m.awayTeam.tla} crest={m.awayTeam.crest} className="!h-6 !w-6" />
              <span className="font-semibold text-sm">{formatTeamPlaceholder(m.awayTeam.shortName)}</span>
            </div>
            <span className="text-sm font-bold tabular-nums">{m.score.fullTime.away ?? "-"}</span>
          </div>

          <div className="mt-2 text-[11px] text-muted-foreground font-medium">
            {m.status === "TBD" || m.status === "NS" ? formatKickoffShort(m.utcDate) : m.status}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2 py-1">
          <div className="flex items-center gap-3 text-muted-foreground">
            <div className="h-6 w-6 shrink-0 rounded-full bg-white/5" />
            <span className="font-semibold text-xs leading-tight line-clamp-1">
              {node.placeholderHome ?? "TBD"}
            </span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground mt-1">
            <div className="h-6 w-6 shrink-0 rounded-full bg-white/5" />
            <span className="font-semibold text-xs leading-tight line-clamp-1">
              {node.placeholderAway ?? "TBD"}
            </span>
          </div>
        </div>
      )}

      {/* Progression Badge */}
      <div className="mt-3 rounded-md bg-white/[0.03] py-1.5 px-2 text-center text-[9px] font-bold uppercase tracking-widest text-muted-foreground/80">
        {progressionText}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// DESKTOP HORIZONTAL TREE
// ------------------------------------------------------------------

function DesktopBracketTree({ tree }: { tree: BracketTreeType }) {
  return (
    <div className="overflow-x-auto pb-8 snap-x snap-mandatory scroll-smooth no-scrollbar [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <div className="flex min-w-max flex-nowrap gap-8 p-4">
        {tree.columns.map((column, colIdx) => (
          <div
            key={column.stage}
            className="flex flex-col flex-nowrap justify-around gap-4 w-40 shrink-0 snap-center"
          >
            <h3 className="mb-4 text-center text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center justify-center gap-1.5">
              {column.stage === "FINAL" && <Trophy className="h-3.5 w-3.5 text-[var(--gold)]" />}
              {formatStage(column.stage)}
            </h3>

            <div className="flex-1 flex flex-col justify-around gap-4 relative">
              {column.nodes.map((node, nodeIdx) => (
                <DesktopBracketNodeCard
                  key={nodeIdx}
                  node={node}
                  isLastColumn={colIdx === tree.columns.length - 1}
                  isTopChild={nodeIdx % 2 === 0}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DesktopBracketNodeCard({
  node,
  isLastColumn,
  isTopChild,
}: {
  node: BracketNode;
  isLastColumn: boolean;
  isTopChild: boolean;
}) {
  const m = node.match;

  return (
    <div className="relative">
      <div className="glass-card rounded-lg p-2 relative z-10 w-full bg-card select-none [-webkit-tap-highlight-color:transparent]">
        {m ? (
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flag code={m.homeTeam.tla} crest={m.homeTeam.crest} className="!h-5 !w-5" />
                <span className="font-semibold text-xs truncate max-w-[70px]">{formatTeamPlaceholder(m.homeTeam.shortName)}</span>
              </div>
              <span className="text-[10px] font-bold tabular-nums">{m.score.fullTime.home ?? "-"}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flag code={m.awayTeam.tla} crest={m.awayTeam.crest} className="!h-5 !w-5" />
                <span className="font-semibold text-xs truncate max-w-[70px]">{formatTeamPlaceholder(m.awayTeam.shortName)}</span>
              </div>
              <span className="text-[10px] font-bold tabular-nums">{m.score.fullTime.away ?? "-"}</span>
            </div>

            <div className="mt-1 border-t border-border-subtle pt-1 text-center text-[9px] text-muted-foreground">
              {m.status === "TBD" || m.status === "NS" ? formatKickoffShort(m.utcDate) : m.status}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-1.5 py-0.5">
            <div className="flex items-center gap-2 text-muted-foreground">
              <div className="h-5 w-5 shrink-0 rounded-full bg-white/5" />
              <span className="font-semibold text-[10px] leading-tight line-clamp-2">
                {node.placeholderHome ?? "TBD"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground mt-1">
              <div className="h-5 w-5 shrink-0 rounded-full bg-white/5" />
              <span className="font-semibold text-[10px] leading-tight line-clamp-2">
                {node.placeholderAway ?? "TBD"}
              </span>
            </div>
          </div>
        )}
      </div>

      {!isLastColumn && (
        <div
          className={`absolute -right-4 w-4 border-r-2 border-border-subtle ${
            isTopChild
              ? "top-1/2 bottom-[-1rem] border-t-2 rounded-tr-md"
              : "bottom-1/2 top-[-1rem] border-b-2 rounded-br-md"
          }`}
        />
      )}
      {!isLastColumn && (
        <div className="absolute -right-8 w-4 top-1/2 border-t-2 border-border-subtle" />
      )}
    </div>
  );
}
