import { Flag } from "@/components/PageShell";
import type { ApiMatch } from "@/lib/football.functions";
import { formatGroup, formatStage, isLiveStatus } from "@/lib/wc.constants";

export function formatKickoff(utc: string) {
  const d = new Date(utc);
  return d.toLocaleString(undefined, {
    timeZone: 'UTC',
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatKickoffShort(utc: string) {
  const d = new Date(utc);
  return d.toLocaleString(undefined, {
    timeZone: 'UTC',
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function MatchTeamsRow({
  m,
  size = "md",
}: {
  m: ApiMatch;
  size?: "md" | "lg";
}) {
  const live = isLiveStatus(m.status);
  const finished = m.status === "FT" || m.status === "AET" || m.status === "PEN";
  const home = m.score.fullTime.home;
  const away = m.score.fullTime.away;
  const showScore = (live || finished) && home != null && away != null;
  const flagClass = size === "lg" ? "!h-12 !w-12" : "!h-10 !w-10";

  return (
    <div className="grid grid-cols-3 items-center">
      <div className="flex flex-col items-center gap-2">
        <Flag code={m.homeTeam.tla} crest={m.homeTeam.crest} className={flagClass} />
        <span className="text-center text-xs font-bold leading-tight">{m.homeTeam.shortName}</span>
      </div>
      <div className="text-center">
        {showScore ? (
          <>
            <div
              className={
                "text-lg font-bold tabular-nums " +
                (live ? "text-[var(--gold)]" : "text-foreground")
              }
            >
              {home} – {away}
            </div>
            {live && (
              <span className="mt-1 inline-block rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-400">
                {m.status}
              </span>
            )}
          </>
        ) : (
          <>
            <div className="text-xs font-bold text-muted-foreground">VS</div>
            <div className="mt-1 text-[10px] font-semibold text-[var(--gold)]">
              {formatKickoffShort(m.utcDate)}
            </div>
          </>
        )}
      </div>
      <div className="flex flex-col items-center gap-2">
        <Flag code={m.awayTeam.tla} crest={m.awayTeam.crest} className={flagClass} />
        <span className="text-center text-xs font-bold leading-tight">{m.awayTeam.shortName}</span>
      </div>
    </div>
  );
}

export function MatchMetaLine({ m }: { m: ApiMatch }) {
  return (
    <>
      {formatStage(m.stage)}
      {m.matchday ? ` · MD ${m.matchday}` : ""}
      {m.group ? ` · ${formatGroup(m.group)}` : ""}
    </>
  );
}
