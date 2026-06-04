export function WembleyIcon({ size = 90, className = "" }: { size?: number; className?: string }) {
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
      aria-label="Wembley Stadium"
    >
      {/* Wembley treatment: linear lines instead of rings (arch = linear element) */}
      {/* Two faint horizontal tier lines */}
      <line x1="8" y1="55" x2="92" y2="55" strokeWidth="0.5" strokeOpacity="0.08" />
      <line x1="12" y1="65" x2="88" y2="65" strokeWidth="0.5" strokeOpacity="0.06" />

      {/* THE ARCH — the defining feature, single dramatic curve */}
      {/* Arch spans from left ground to right ground, peaks high */}
      <path
        d="M 12 62 Q 50 4 88 62"
        strokeWidth="2.2"
        strokeOpacity="0.95"
      />

      {/* Arch vertical support column — left foot */}
      <line x1="12" y1="62" x2="12" y2="72" strokeWidth="1.6" />

      {/* Arch vertical support column — right foot */}
      <line x1="88" y1="62" x2="88" y2="72" strokeWidth="1.6" />

      {/* Stadium body — outer wall */}
      <rect x="8" y="52" width="84" height="22" rx="2" strokeWidth="1.0" />

      {/* Upper tier ledge */}
      <line x1="8" y1="58" x2="92" y2="58" strokeWidth="0.7" strokeOpacity="0.6" />

      {/* Lower tier ledge */}
      <line x1="8" y1="64" x2="92" y2="64" strokeWidth="0.7" strokeOpacity="0.6" />

      {/* Roof over upper tier (extends from arch base inward) */}
      <path
        d="M 12 58 L 22 52 L 78 52 L 88 58"
        strokeWidth="0.8"
        strokeOpacity="0.7"
      />

      {/* Pitch — visible at the bottom of the bowl */}
      <rect x="28" y="66" width="44" height="6" rx="1" strokeWidth="0.6" strokeOpacity="0.5" />

      {/* Cable suspenders from arch down to roof (5 per side) */}
      {[20, 30, 50, 70, 80].map((x) => {
        // Point on the arch curve (quadratic bezier approximation)
        const t = (x - 12) / 76;
        const archY = 62 - 58 * 4 * t * (1 - t); // parabola approximation
        return (
          <line
            key={x}
            x1={x} y1={archY + 2}
            x2={x} y2={52}
            strokeWidth="0.4"
            strokeOpacity="0.45"
          />
        );
      })}
    </svg>
  );
}
