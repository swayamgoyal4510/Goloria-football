export function MaracanaIcon({ size = 90, className = "" }: { size?: number; className?: string }) {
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
      aria-label="Estádio do Maracanã"
    >
      {/* Ambient rings — 3 concentric ovals */}
      <ellipse cx="50" cy="40" rx="46" ry="36" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.06" />
      <ellipse cx="50" cy="40" rx="38" ry="29" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.04" />
      <ellipse cx="50" cy="40" rx="30" ry="22" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.02" />

      {/* Outer roof ring */}
      <ellipse cx="50" cy="40" rx="42" ry="33" strokeWidth="1.4" />

      {/* Upper tier rim */}
      <ellipse cx="50" cy="40" rx="34" ry="26" strokeWidth="1.0" />

      {/* Middle tier */}
      <ellipse cx="50" cy="40" rx="26" ry="19" strokeWidth="0.9" />

      {/* Lower tier / inner bowl */}
      <ellipse cx="50" cy="40" rx="18" ry="12" strokeWidth="0.8" />

      {/* Pitch rectangle */}
      <rect x="38" y="33" width="24" height="14" rx="2" strokeWidth="0.7" strokeOpacity="0.7" />

      {/* Centre circle on pitch */}
      <circle cx="50" cy="40" r="3" strokeWidth="0.6" strokeOpacity="0.6" />

      {/* Roof support spokes (8 spokes) */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 50 + 26 * Math.cos(rad);
        const y1 = 40 + 19 * Math.sin(rad);
        const x2 = 50 + 34 * Math.cos(rad);
        const y2 = 40 + 26 * Math.sin(rad);
        return (
          <line
            key={angle}
            x1={x1} y1={y1}
            x2={x2} y2={y2}
            strokeWidth="0.5"
            strokeOpacity="0.5"
          />
        );
      })}
    </svg>
  );
}
