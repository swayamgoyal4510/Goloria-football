export function GoalOfCenturyIcon({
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
      aria-label="Goal of the Century — Maradona, 1986"
    >
      {/* Pitch ground reference */}
      <line x1="0" y1="76" x2="100" y2="76" strokeWidth="0.35" strokeOpacity="0.09" />

      {/* ── THE 5 DEFENDERS — anonymous dots. No faces. No names. ── */}
      {/* They are obstacles. The path defines them, not the other way around. */}
      <circle cx="74" cy="36" r="2.5" fill="currentColor" stroke="none" opacity="0.50" />
      <circle cx="62" cy="20" r="2.5" fill="currentColor" stroke="none" opacity="0.50" />
      <circle cx="50" cy="36" r="2.5" fill="currentColor" stroke="none" opacity="0.50" />
      <circle cx="36" cy="20" r="2.5" fill="currentColor" stroke="none" opacity="0.50" />
      <circle cx="24" cy="36" r="2.5" fill="currentColor" stroke="none" opacity="0.50" />

      {/* ── THE THREAD — one unbroken line ── */}
      {/* From the Argentine half to the England goal.
          60 metres. 10 seconds. 5 defenders bypassed.
          Not a plan — an act of pure will.
          The path weaves above and below each defender alternately. */}
      <path
        d="M 88 18
           C 84 18 82 36 76 36
           C 70 36 68 18 62 18
           C 56 18 54 36 48 36
           C 42 36 42 18 36 18
           C 30 18 26 36 22 36
           C 18 36 16 52 12 60"
        strokeWidth="1.5"
        strokeOpacity="0.92"
      />

      {/* ── BALL — the starting point. The thread begins here. ── */}
      <circle cx="88" cy="18" r="4.5" strokeWidth="1.3" />

      {/* ── GOAL — the destination. Small, almost humble. ── */}
      {/* Its size compared to the journey is the entire point. */}
      <rect x="5" y="58" width="16" height="10" rx="1" strokeWidth="0.9" strokeOpacity="0.70" />
      <circle cx="11" cy="64" r="1.0" fill="currentColor" stroke="none" opacity="0.38" />
    </svg>
  );
}
