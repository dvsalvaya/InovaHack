export function PersonAvatar({ name, url, size = 56 }: { name: string; url?: string | null; size?: number }) {
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("") || "?";
  if (url) return <img src={url} alt={name} width={size} height={size} className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />;
  return (
    <div aria-hidden="true" className="flex shrink-0 items-center justify-center rounded-full bg-secondary font-display font-bold text-secondary-foreground" style={{ width: size, height: size, fontSize: size / 2.6 }}>
      {initials}
    </div>
  );
}
