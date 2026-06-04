export function MessiTrophyIcon({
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
      aria-label="Messi Lifts The Trophy — Qatar 2022"
    >
      {/* ══════════════════════════════════════════════
          THE TROPHY — maximum geometric detail.
          This is the most detailed element in the system.
          After 20 years, the object became larger than the man.
          18 distinct strokes. The trophy dominates the canvas.
          ══════════════════════════════════════════════ */}

      {/* Cup opening rim — a gentle upward arc at the crown */}
      <path d="M 32 8 Q 50 3 68 8" strokeWidth="1.35" />

      {/* Inner rim detail — second ring inside the cup opening */}
      <path d="M 37 11 Q 50 7 63 11" strokeWidth="0.5" strokeOpacity="0.42" />

      {/* Cup left body — sweeps outward, then back in at the waist */}
      <path d="M 32 8 C 25 16 23 24 27 32" strokeWidth="1.2" />

      {/* Cup right body — mirror of left */}
      <path d="M 68 8 C 75 16 77 24 73 32" strokeWidth="1.2" />

      {/* Cup base curve — the widest point of the cup body */}
      <path d="M 27 32 Q 50 36 73 32" strokeWidth="1.0" />

      {/* Left handle — the small ear that makes it unmistakably a trophy */}
      <path d="M 27 20 C 19 20 19 13 27 16" strokeWidth="1.05" strokeOpacity="0.88" />

      {/* Right handle — mirror */}
      <path d="M 73 20 C 81 20 81 13 73 16" strokeWidth="1.05" strokeOpacity="0.88" />

      {/* Handle inner line — subtle reinforcement of depth */}
      <path d="M 27 19 C 22 19 22 15 27 17" strokeWidth="0.4" strokeOpacity="0.35" />
      <path d="M 73 19 C 78 19 78 15 73 17" strokeWidth="0.4" strokeOpacity="0.35" />

      {/* Stem — the narrow connector between cup and base */}
      <line x1="50" y1="32" x2="50" y2="44" strokeWidth="1.1" />

      {/* Base tier 1 — widening at the shoulder of the base */}
      <line x1="44" y1="44" x2="56" y2="44" strokeWidth="1.1" />

      {/* Base tier 2 — middle platform */}
      <line x1="42" y1="48" x2="58" y2="48" strokeWidth="1.0" />

      {/* Base tier 3 — widest plinth platform */}
      <line x1="38" y1="52" x2="62" y2="52" strokeWidth="1.25" />

      {/* ══════════════════════════════════════════════
          THE FIGURE — minimum detail. 4 strokes.
          The man is barely visible.
          The trophy is larger than the man holding it.
          This inversion is the entire emotional narrative.
          ══════════════════════════════════════════════ */}

      {/* Body — a single thin vertical line */}
      <line
        x1="50" y1="55"
        x2="50" y2="74"
        strokeWidth="0.9"
        strokeOpacity="0.60"
      />

      {/* Left arm — reaching up-left, hands meeting the trophy base */}
      <line
        x1="50" y1="58"
        x2="37" y2="51"
        strokeWidth="0.85"
        strokeOpacity="0.60"
      />

      {/* Right arm — reaching up-right, mirror of left */}
      <line
        x1="50" y1="58"
        x2="63" y2="51"
        strokeWidth="0.85"
        strokeOpacity="0.60"
      />

      {/* Feet — a tiny horizontal mark. The entire weight of the world stood here. */}
      <line
        x1="46" y1="74"
        x2="54" y2="74"
        strokeWidth="0.8"
        strokeOpacity="0.50"
      />

      {/* ══════════════════════════════════════════════
          THE INVERTED STARBURST — energy rising from earth.
          Not from the trophy downward.
          From the ground UPWARD.
          For 20 years the world sent its weight downward onto him.
          This once, it sends it back up.
          ══════════════════════════════════════════════ */}

      {/* Ray: far left */}
      <line x1="50" y1="74" x2="35" y2="71" strokeWidth="0.6" strokeOpacity="0.38" />

      {/* Ray: left */}
      <line x1="50" y1="74" x2="42" y2="69" strokeWidth="0.7" strokeOpacity="0.50" />

      {/* Ray: right */}
      <line x1="50" y1="74" x2="58" y2="69" strokeWidth="0.7" strokeOpacity="0.50" />

      {/* Ray: far right */}
      <line x1="50" y1="74" x2="65" y2="71" strokeWidth="0.6" strokeOpacity="0.38" />
    </svg>
  );
}
