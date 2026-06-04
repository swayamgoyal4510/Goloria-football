export function AztecaIcon({ size = 90, className = "" }: { size?: number; className?: string }) {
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
      aria-label="Estadio Azteca"
    >
      {/* Ambient rings — 3 concentric ovals */}
      <ellipse cx="50" cy="40" rx="46" ry="35" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.06" />
      <ellipse cx="50" cy="40" rx="37" ry="28" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.04" />
      <ellipse cx="50" cy="40" rx="28" ry="21" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.02" />

      {/* Outer cantilevered rim — slightly flared (larger rx) */}
      <ellipse cx="50" cy="40" rx="43" ry="32" strokeWidth="1.6" />

      {/* Octagonal upper deck — approximated as octagon */}
      <polygon
        points="
          50,8
          72,14
          82,34
          78,56
          58,68
          42,68
          22,56
          18,34
          28,14
        "
        strokeWidth="1.0"
        strokeOpacity="0.85"
      />

      {/* Inner bowl */}
      <ellipse cx="50" cy="40" rx="22" ry="16" strokeWidth="0.9" />

      {/* Pitch */}
      <rect x="37" y="33" width="26" height="14" rx="2" strokeWidth="0.7" strokeOpacity="0.7" />

      {/* Centre circle */}
      <circle cx="50" cy="40" r="3" strokeWidth="0.6" strokeOpacity="0.6" />

      {/* Entry ramp — offset NW */}
      <line x1="22" y1="20" x2="15" y2="12" strokeWidth="0.8" strokeOpacity="0.6" />
      <line x1="28" y1="16" x2="21" y2="8" strokeWidth="0.8" strokeOpacity="0.6" />

      {/* Entry ramp — offset SE */}
      <line x1="78" y1="60" x2="85" y2="68" strokeWidth="0.8" strokeOpacity="0.6" />
      <line x1="72" y1="64" x2="79" y2="72" strokeWidth="0.8" strokeOpacity="0.6" />
    </svg>
  );
}
