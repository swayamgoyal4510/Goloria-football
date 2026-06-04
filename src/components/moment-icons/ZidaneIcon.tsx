export function ZidaneIcon({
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
      aria-label="Zidane Headbutt — France vs Italy, 2006"
    >
      {/* Ambient: stadium arc */}
      <ellipse cx="50" cy="82" rx="68" ry="52" strokeWidth="0.3" strokeOpacity="0.055" />
      <line x1="2" y1="78" x2="98" y2="78" strokeWidth="0.4" strokeOpacity="0.09" />

      {/* LEFT FIGURE — Zidane, leaning forward into the impact */}
      <circle cx="35" cy="17" r="5.5" strokeWidth="1.3" />
      <line x1="35" y1="22" x2="33" y2="27" strokeWidth="1.1" />
      <line x1="33" y1="27" x2="27" y2="54" strokeWidth="1.35" />
      <line x1="30" y1="37" x2="17" y2="30" strokeWidth="1.05" />
      <line x1="30" y1="37" x2="44" y2="26" strokeWidth="1.05" />
      <line x1="27" y1="54" x2="19" y2="78" strokeWidth="1.1" />
      <line x1="27" y1="54" x2="34" y2="78" strokeWidth="1.1" />

      {/* RIGHT FIGURE — Materazzi, recoiling from the impact */}
      <circle cx="65" cy="17" r="5.5" strokeWidth="1.3" />
      <line x1="65" y1="22" x2="67" y2="27" strokeWidth="1.1" />
      <line x1="67" y1="27" x2="73" y2="54" strokeWidth="1.35" />
      <line x1="70" y1="37" x2="56" y2="26" strokeWidth="1.05" />
      <line x1="70" y1="37" x2="83" y2="30" strokeWidth="1.05" />
      <line x1="73" y1="54" x2="66" y2="78" strokeWidth="1.1" />
      <line x1="73" y1="54" x2="81" y2="78" strokeWidth="1.1" />

      {/* IMPACT POINT */}
      <circle cx="50" cy="17" r="1.4" fill="currentColor" stroke="none" />
      <line x1="50" y1="17" x2="50" y2="8"  strokeWidth="1.0" strokeOpacity="0.82" />
      <line x1="50" y1="17" x2="58" y2="11" strokeWidth="0.9" strokeOpacity="0.70" />
      <line x1="50" y1="17" x2="42" y2="11" strokeWidth="0.9" strokeOpacity="0.70" />
      <line x1="50" y1="17" x2="61" y2="17" strokeWidth="0.85" strokeOpacity="0.58" />
      <line x1="50" y1="17" x2="39" y2="17" strokeWidth="0.85" strokeOpacity="0.58" />
      <line x1="50" y1="17" x2="57" y2="24" strokeWidth="0.75" strokeOpacity="0.45" />
      <line x1="50" y1="17" x2="43" y2="24" strokeWidth="0.75" strokeOpacity="0.45" />
    </svg>
  );
}
