export function CrossbarIcon({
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
      aria-label="The Crossbar Question — England vs West Germany, 1966"
    >
      {/* Ambient: faint goal interior — the space the ball almost certainly entered */}
      <rect
        x="8" y="4"
        width="84" height="20"
        strokeWidth="0.22"
        strokeOpacity="0.07"
      />

      {/* ── THE GOAL POSTS ── */}
      <line x1="8"  y1="24" x2="8"  y2="52" strokeWidth="1.65" strokeOpacity="0.84" />
      <line x1="92" y1="24" x2="92" y2="52" strokeWidth="1.65" strokeOpacity="0.84" />

      {/* ── THE CROSSBAR — the law that separates goal from no-goal ── */}
      {/* The boldest element in the composition. Inviolable. Absolute. */}
      <line x1="8" y1="24" x2="92" y2="24" strokeWidth="2.3" strokeOpacity="0.95" />

      {/* ── THE BALL ── */}
      {/* Sitting tangent to the UNDERSIDE of the crossbar.
          Its top edge is at y=24. Its center is at y=32. Its radius is 8.
          Not above. Not below. Exactly here.
          This is the most precisely placed element in the system. */}
      <circle cx="50" cy="32" r="8" strokeWidth="1.5" />

      {/* Ball panel seams — minimal, for instant object recognition */}
      <path d="M 44 26 Q 50 32 56 26" strokeWidth="0.48" strokeOpacity="0.38" />
      <path d="M 42 34 Q 50 30 58 34" strokeWidth="0.48" strokeOpacity="0.38" />

      {/* ── THE FORENSIC DOTTED LINE ── */}
      {/* From the bottom of the ball, descending toward the goal line.
          It does not reach the goal line. That is the point.
          The measurement was never made definitively. */}
      <line
        x1="50" y1="40"
        x2="50" y2="58"
        strokeWidth="0.55"
        strokeOpacity="0.28"
        strokeDasharray="2.0 2.8"
      />

      {/* ── THE QUESTION MARK ── */}
      {/* The only non-geometric symbol in the entire illustration system.
          It appears here, and only here, because it was earned.
          60 years of argument rendered in a curve and a dot. */}

      {/* Arc — the hook of the question mark */}
      <path
        d="M 46 60 C 46 55 54 55 54 60 C 54 65 50 66 50 69"
        strokeWidth="1.15"
        strokeOpacity="0.82"
      />

      {/* Dot — the full stop that was never delivered */}
      <circle
        cx="50" cy="73"
        r="1.5"
        fill="currentColor"
        stroke="none"
        opacity="0.75"
      />

      {/* ── THE GOAL LINE — barely visible. The verdict that was never confirmed. ── */}
      <line
        x1="8" y1="78"
        x2="92" y2="78"
        strokeWidth="0.5"
        strokeOpacity="0.14"
      />
    </svg>
  );
}
