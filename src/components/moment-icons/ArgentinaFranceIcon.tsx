export function ArgentinaFranceIcon({
  size = 90,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  // Argentina: all 5 spots scored (solid). France: 3 scored, 2 saved/missed (hollow).
  const argPenalties = [8, 17, 26, 35, 44];
  const fraPenalties = [56, 65, 74, 83, 92];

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
      aria-label="Argentina vs France — 2022 World Cup Final"
    >
      {/* Vertical axis of fate — dashed */}
      <line
        x1="50" y1="3" x2="50" y2="75"
        strokeWidth="0.5" strokeOpacity="0.22"
        strokeDasharray="2.5 3.0"
      />

      {/* Shared pitch center circle */}
      <circle cx="50" cy="36" r="13" strokeWidth="0.45" strokeOpacity="0.12" />
      <circle cx="50" cy="36" r="1.2" fill="currentColor" stroke="none" opacity="0.14" />

      {/* ═══ LEFT TROPHY — Argentina ═══ */}
      <path d="M 16 22 Q 22 19 28 22" strokeWidth="1.0" />
      <line x1="16" y1="22" x2="12" y2="38" strokeWidth="1.05" />
      <line x1="28" y1="22" x2="32" y2="38" strokeWidth="1.05" />
      <path d="M 12 38 Q 22 41 32 38" strokeWidth="0.9" />
      <path d="M 12 28 C 8 26 8 23 12 24" strokeWidth="0.9" strokeOpacity="0.80" />
      <path d="M 32 28 C 36 26 36 23 32 24" strokeWidth="0.9" strokeOpacity="0.80" />
      <line x1="22" y1="38" x2="22" y2="52" strokeWidth="1.0" />
      <line x1="16" y1="52" x2="28" y2="52" strokeWidth="1.0" />
      <line x1="14" y1="56" x2="30" y2="56" strokeWidth="1.0" />
      {/* Score: 3 dots */}
      <circle cx="38" cy="25" r="1.1" fill="currentColor" stroke="none" opacity="0.65" />
      <circle cx="38" cy="30" r="1.1" fill="currentColor" stroke="none" opacity="0.65" />
      <circle cx="38" cy="35" r="1.1" fill="currentColor" stroke="none" opacity="0.65" />

      {/* ═══ RIGHT TROPHY — France (mirrored) ═══ */}
      <path d="M 72 22 Q 78 19 84 22" strokeWidth="1.0" />
      <line x1="72" y1="22" x2="68" y2="38" strokeWidth="1.05" />
      <line x1="84" y1="22" x2="88" y2="38" strokeWidth="1.05" />
      <path d="M 68 38 Q 78 41 88 38" strokeWidth="0.9" />
      <path d="M 68 28 C 64 26 64 23 68 24" strokeWidth="0.9" strokeOpacity="0.80" />
      <path d="M 88 28 C 92 26 92 23 88 24" strokeWidth="0.9" strokeOpacity="0.80" />
      <line x1="78" y1="38" x2="78" y2="52" strokeWidth="1.0" />
      <line x1="72" y1="52" x2="84" y2="52" strokeWidth="1.0" />
      <line x1="70" y1="56" x2="86" y2="56" strokeWidth="1.0" />
      {/* Score: 3 dots */}
      <circle cx="62" cy="25" r="1.1" fill="currentColor" stroke="none" opacity="0.65" />
      <circle cx="62" cy="30" r="1.1" fill="currentColor" stroke="none" opacity="0.65" />
      <circle cx="62" cy="35" r="1.1" fill="currentColor" stroke="none" opacity="0.65" />

      {/* Penalty section divider */}
      <line x1="5" y1="64" x2="95" y2="64" strokeWidth="0.3" strokeOpacity="0.12" />

      {/* Argentina penalties — all 5 solid */}
      {argPenalties.map((x) => (
        <circle
          key={x}
          cx={x} cy="71" r="2.6"
          fill="currentColor" stroke="currentColor"
          strokeWidth="0.6" opacity="0.75"
        />
      ))}

      {/* France penalties — 3 solid, 2 hollow (the margin) */}
      {fraPenalties.map((x, i) =>
        i < 3 ? (
          <circle
            key={x}
            cx={x} cy="71" r="2.6"
            fill="currentColor" stroke="currentColor"
            strokeWidth="0.6" opacity="0.75"
          />
        ) : (
          <circle
            key={x}
            cx={x} cy="71" r="2.6"
            fill="none" stroke="currentColor"
            strokeWidth="1.0" opacity="0.48"
          />
        )
      )}
    </svg>
  );
}
