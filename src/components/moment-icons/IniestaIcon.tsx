export function IniestaIcon({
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
      aria-label="Iniesta Wins It — Spain vs Netherlands, 2010"
    >
      {/* ── CROWD TEXTURE — 84,490 voices made into horizontal lines ── */}
      {/* The roar is not shown. It is felt as texture below the figure. */}
      <line x1="2"  y1="68" x2="98" y2="68" strokeWidth="0.45" strokeOpacity="0.12" />
      <line x1="2"  y1="72" x2="98" y2="72" strokeWidth="0.38" strokeOpacity="0.09" />
      <line x1="2"  y1="76" x2="98" y2="76" strokeWidth="0.30" strokeOpacity="0.06" />

      {/* ── THE FIGURE — one man at the center of the universe ── */}

      {/* Head */}
      <circle cx="50" cy="40" r="5.5" strokeWidth="1.3" />

      {/* Body */}
      <line x1="50" y1="46" x2="50" y2="66" strokeWidth="1.1" />

      {/* Arms — the cathedral wingspan ── */}
      {/* This is the widest human gesture: THIS IS IT.
          Arms extend nearly to the edges of the frame.
          At mobile size this cross reads instantly as triumph. */}
      <line x1="50" y1="52" x2="10" y2="52" strokeWidth="1.2" />
      <line x1="50" y1="52" x2="90" y2="52" strokeWidth="1.2" />

      {/* Feet — planted on the ground of history */}
      <line x1="44" y1="66" x2="56" y2="66" strokeWidth="0.9" strokeOpacity="0.65" />

      {/* ── THE BALL — already released. The goal is already scored. ── */}
      {/* Above and to the right. Still ascending.
          The figure is not looking at it. He doesn't need to.
          He already knows. */}
      <circle cx="66" cy="16" r="8.5" strokeWidth="1.5" />
      {/* Ball panel seams */}
      <path d="M 60 10 Q 66 16 72 10" strokeWidth="0.48" strokeOpacity="0.38" />
      <path d="M 58 18 Q 66 14 74 18" strokeWidth="0.48" strokeOpacity="0.38" />

      {/* ── TRAJECTORY TRACE — the arc of the 116th-minute strike ── */}
      {/* A faint dashed arc. The path the ball took.
          From the right foot (near 55, 66) up to the ball position.
          Barely visible — the action is already in the past. */}
      <path
        d="M 55 65 Q 64 44 64 24"
        strokeWidth="0.45"
        strokeOpacity="0.22"
        strokeDasharray="1.8 2.5"
      />
    </svg>
  );
}
