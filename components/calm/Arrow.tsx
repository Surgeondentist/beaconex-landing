export function Arrow({
  stroke = "#fff",
  className,
}: {
  stroke?: string;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

export function LayersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 75 80" aria-hidden="true">
      <defs>
        <linearGradient id="gButter" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbf3b8" />
          <stop offset="100%" stopColor="#efdc84" />
        </linearGradient>
        <linearGradient id="gIndigo" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5b8fff" />
          <stop offset="100%" stopColor="#0066ff" />
        </linearGradient>
        <linearGradient id="gLilac" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8eb6ff" />
          <stop offset="100%" stopColor="#3385ff" />
        </linearGradient>
      </defs>
      <polygon points="37.5,8 73,22 37.5,36 2,22" fill="url(#gLilac)" />
      <polygon points="73,22 73,27 37.5,41 37.5,36" fill="#2a6fe0" />
      <polygon points="37.5,28 73,42 37.5,56 2,42" fill="url(#gIndigo)" />
      <polygon points="73,42 73,47 37.5,61 37.5,56" fill="#0052cc" />
      <polygon points="37.5,44 73,58 37.5,72 2,58" fill="url(#gButter)" />
      <polygon points="73,58 73,63 37.5,77 37.5,72" fill="#e2cd6c" />
    </svg>
  );
}
