export function JamesRodriguezIcon({
  size = 90,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size * 0.8}
      viewBox="-5 -4 110 88"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-label="James Rodriguez — Colombia vs Uruguay, 2014"
    >
      {/* ── GOAL — upper-right corner. The destination. ── */}
      {/* Small, precise. Top-corner placement was deliberate. */}
      <rect x="70" y="6" width="22" height="14" rx="1" strokeWidth="0.95" strokeOpacity="0.70" />
      {/* Goal net suggestion — a single faint diagonal line inside */}
      <line
        x1="72" y1="8" x2="90" y2="18"
        strokeWidth="0.3" strokeOpacity="0.22"
      />

      {/* ── THE BALL — at the volley point, lower-left ── */}
      {/* After the chest trap, it dropped to knee height.
          He didn't wait. He struck it before it touched the ground. */}
      <circle cx="26" cy="62" r="8.5" strokeWidth="1.5" />
      {/* Ball seams */}
      <path d="M 20 56 Q 26 62 32 56" strokeWidth="0.48" strokeOpacity="0.38" />
      <path d="M 18 64 Q 26 60 34 64" strokeWidth="0.48" strokeOpacity="0.38" />

      {/* ── THE TRAJECTORY — a single clean arc ── */}
      {/* From the volley point (lower-left) to the top-right corner of the goal.
          The most direct available path through 30 metres of Colombian ambition.
          Graceful. Inevitable. The shape of a perfect volley. */}
      <path
        d="M 33 57 C 52 34 65 18 78 12"
        strokeWidth="1.5"
        strokeOpacity="0.88"
      />

      {/* Entry point — the ball's arrival at the net */}
      <circle cx="78" cy="12" r="1.6" fill="currentColor" stroke="none" opacity="0.52" />

      {/* ── KICKING LEG — the barest suggestion of the striker ── */}
      {/* A single angled line: the follow-through after contact.
          Pointing from lower-body up toward the ball.
          This is more anonymous than a figure — it is pure function. */}
      <line
        x1="12" y1="72"
        x2="24" y2="56"
        strokeWidth="1.05"
        strokeOpacity="0.72"
      />

      {/* Pitch ground */}
      <line x1="0" y1="76" x2="100" y2="76" strokeWidth="0.35" strokeOpacity="0.09" />
    </svg>
  );
}
