export function MaracanazoIcon({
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
      aria-label="Maracanazo — Uruguay vs Brazil, 1950"
    >
      {/* ── THE BOWL — outer stadium wall ── */}
      {/* The dominant structural ring. Hard, bold, architectural. */}
      <ellipse cx="50" cy="42" rx="47" ry="33" strokeWidth="1.85" />

      {/* Inner structural ring — the bowl walls */}
      <ellipse cx="50" cy="42" rx="40" ry="27" strokeWidth="0.9" strokeOpacity="0.55" />

      {/* ── THE CROWD — concentric dashed rings ── */}
      {/* Each dashed ellipse simulates a packed row of 200,000 witnesses.
          Density decreases toward the pitch — the crowd surrounds the emptiness.
          This is the entire emotional content: scale confronting void. */}
      <ellipse
        cx="50" cy="42" rx="36" ry="23"
        strokeWidth="0.55" strokeOpacity="0.52"
        strokeDasharray="1.2 3.8"
      />
      <ellipse
        cx="50" cy="42" rx="31" ry="20"
        strokeWidth="0.55" strokeOpacity="0.44"
        strokeDasharray="1.2 3.6"
      />
      <ellipse
        cx="50" cy="42" rx="26" ry="17"
        strokeWidth="0.55" strokeOpacity="0.36"
        strokeDasharray="1.2 3.4"
      />
      <ellipse
        cx="50" cy="42" rx="21" ry="14"
        strokeWidth="0.55" strokeOpacity="0.27"
        strokeDasharray="1.2 3.2"
      />
      <ellipse
        cx="50" cy="42" rx="17" ry="11"
        strokeWidth="0.55" strokeOpacity="0.19"
        strokeDasharray="1.2 3.0"
      />

      {/* ── THE EMPTY PITCH — the center of the wound ── */}
      {/* Clean. Un-dashed. No players. No ball.
          This rectangle is empty on purpose.
          History does not remember the players. It remembers the silence. */}
      <rect
        x="34" y="35"
        width="32" height="14"
        rx="1.5"
        strokeWidth="0.75"
        strokeOpacity="0.50"
      />

      {/* Center spot — implied, not filled. An absence. */}
      <circle
        cx="50" cy="42"
        r="1.8"
        strokeWidth="0.5"
        strokeOpacity="0.22"
      />

      {/* Halfway line — barely visible */}
      <line
        x1="34" y1="42"
        x2="66" y2="42"
        strokeWidth="0.3"
        strokeOpacity="0.18"
      />
    </svg>
  );
}
