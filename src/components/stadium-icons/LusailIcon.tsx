export function LusailIcon({ size = 90, className = "" }: { size?: number; className?: string }) {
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
      aria-label="Lusail Stadium"
    >
      {/* Ambient rings — 2 concentric ellipses (subtle) */}
      <ellipse cx="50" cy="42" rx="46" ry="30" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.05" />
      <ellipse cx="50" cy="42" rx="36" ry="22" stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.02" />

      {/* Outer bowl — flattened ellipse (the "golden UFO" profile) */}
      <ellipse cx="50" cy="42" rx="42" ry="26" strokeWidth="1.5" />

      {/* Diamond/hexagonal faceted cladding pattern on the exterior */}
      {/* Top arc segment diamonds */}
      {[-30, -15, 0, 15, 30].map((offset, i) => {
        const angle = (offset * Math.PI) / 180;
        const cx = 50 + 42 * Math.sin(angle);
        const cy = 42 - 26 * Math.cos(angle);
        return (
          <polygon
            key={`top-${i}`}
            points={`${cx},${cy - 4} ${cx + 5},${cy} ${cx},${cy + 4} ${cx - 5},${cy}`}
            strokeWidth="0.6"
            strokeOpacity="0.55"
          />
        );
      })}

      {/* Bottom arc segment diamonds */}
      {[-22, -8, 8, 22].map((offset, i) => {
        const angle = ((offset + 180) * Math.PI) / 180;
        const cx = 50 + 42 * Math.sin(angle);
        const cy = 42 - 26 * Math.cos(angle);
        return (
          <polygon
            key={`bot-${i}`}
            points={`${cx},${cy - 4} ${cx + 5},${cy} ${cx},${cy + 4} ${cx - 5},${cy}`}
            strokeWidth="0.6"
            strokeOpacity="0.55"
          />
        );
      })}

      {/* Inner seating bowl rim */}
      <ellipse cx="50" cy="42" rx="30" ry="18" strokeWidth="1.0" />

      {/* Second inner ring */}
      <ellipse cx="50" cy="42" rx="20" ry="12" strokeWidth="0.8" />

      {/* Pitch */}
      <rect x="36" y="36" width="28" height="12" rx="2" strokeWidth="0.7" strokeOpacity="0.7" />

      {/* Centre circle */}
      <circle cx="50" cy="42" r="3" strokeWidth="0.6" strokeOpacity="0.6" />

      {/* Roof canopy — flat elliptical lid */}
      <ellipse cx="50" cy="26" rx="36" ry="6" strokeWidth="0.9" strokeOpacity="0.8" />

      {/* Roof supports (4 pillars) */}
      {[-28, -10, 10, 28].map((dx) => (
        <line
          key={dx}
          x1={50 + dx} y1={26}
          x2={50 + dx} y2={42 - 18 * Math.sqrt(1 - (dx / 30) ** 2)}
          strokeWidth="0.5"
          strokeOpacity="0.4"
        />
      ))}
    </svg>
  );
}
