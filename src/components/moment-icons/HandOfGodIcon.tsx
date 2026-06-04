export function HandOfGodIcon({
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
      aria-label="Hand of God — Argentina vs England, 1986"
    >
      {/* Ambient: faint goal area box — the sacred space the ball entered */}
      <rect
        x="14" y="4"
        width="72" height="34"
        strokeWidth="0.25"
        strokeOpacity="0.07"
      />

      {/* Goal post stubs */}
      <line x1="9"  y1="38" x2="9"  y2="62" strokeWidth="1.6" strokeOpacity="0.85" />
      <line x1="91" y1="38" x2="91" y2="62" strokeWidth="1.6" strokeOpacity="0.85" />

      {/* The crossbar — THE LAW. Bold. Absolute. */}
      <line x1="9" y1="38" x2="91" y2="38" strokeWidth="2.1" strokeOpacity="0.92" />

      {/* The ball — inside the goal, above the crossbar. The crime. */}
      <circle cx="50" cy="16" r="10" strokeWidth="1.5" />
      {/* Ball panel seams */}
      <path d="M 43 10 Q 50 16 57 10" strokeWidth="0.5" strokeOpacity="0.40" />
      <path d="M 41 19 Q 50 15 59 19" strokeWidth="0.5" strokeOpacity="0.40" />
      <path d="M 44 23 Q 50 16 56 23" strokeWidth="0.5" strokeOpacity="0.35" />

      {/* Forensic measurement line — the distance the hand traveled */}
      <line
        x1="50" y1="26"
        x2="50" y2="38"
        strokeWidth="0.45"
        strokeOpacity="0.28"
        strokeDasharray="1.8 2.4"
      />

      {/* Palm base arc */}
      <path d="M 34 76 Q 50 80 66 76" strokeWidth="0.9" strokeOpacity="0.60" />

      {/* Thumb — outer left, shorter, angled outward */}
      <path d="M 35 73 C 31 65 28 57 32 48" strokeWidth="1.15" strokeOpacity="0.92" />

      {/* Index finger */}
      <path d="M 43 71 L 40 43" strokeWidth="1.15" strokeOpacity="0.92" />

      {/* Middle finger — the tallest, the transgressor.
          Reaches exactly to y=38, the crossbar.
          This is the forensic detail. */}
      <path d="M 50 70 L 50 38" strokeWidth="1.45" strokeOpacity="1.0" />

      {/* Ring finger */}
      <path d="M 57 71 L 60 44" strokeWidth="1.15" strokeOpacity="0.92" />

      {/* Pinky — outer right, shorter, angled outward */}
      <path d="M 65 73 C 68 65 70 57 67 49" strokeWidth="1.15" strokeOpacity="0.92" />
    </svg>
  );
}
