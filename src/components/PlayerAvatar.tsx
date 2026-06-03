import { memo, useState } from "react";

function hueFrom(code: string) {
  let h = 0;
  for (let i = 0; i < code.length; i++) h = (h * 31 + code.charCodeAt(i)) % 360;
  return h;
}

export const PlayerAvatar = memo(function PlayerAvatar({
  name,
  image,
  className = "",
}: {
  name: string;
  image?: string | null;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <img 
        src={image} 
        alt={name} 
        onError={() => setImgError(true)}
        className={"h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-border-subtle bg-card " + className} 
      />
    );
  }

  const initials = name
    .split(" ")
    .map(n => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const hue = hueFrom(name);
  const bg = `linear-gradient(135deg, hsl(${hue} 45% 22%), hsl(${(hue + 30) % 360} 50% 14%))`;

  return (
    <div
      aria-label={name}
      className={
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[13px] font-bold tracking-wider text-white ring-1 ring-white/20 " +
        className
      }
      style={{ background: bg }}
    >
      {initials}
    </div>
  );
});
