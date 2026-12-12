/**
 * Monograma BX en versión plana (Sistema de marca v1, brand/README.md §5):
 * B en Azul Señal #0066FF, X en Plata #C8D2E1, sobre cuadro Superficie Noche.
 * Uso: UI, documentos y tamaños pequeños. La versión metálica con brillo
 * (public/branding/) queda para avatar, portada y video.
 */
export function BrandMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="40" height="40" rx="7" fill="#0c1422" />
      <rect x="0.5" y="0.5" width="39" height="39" rx="6.5" fill="none" stroke="#1c2740" />
      {/* B */}
      <path
        fill="#0066ff"
        d="M7 8h10.2c4.3 0 6.6 2.1 6.6 5.4 0 2.2-1.1 3.7-2.9 4.4 2.3.6 3.7 2.4 3.7 4.9 0 3.6-2.6 5.9-7 5.9H7V8zm5.3 8.2h3.9c1.5 0 2.3-.7 2.3-2 0-1.2-.8-1.9-2.3-1.9h-3.9v3.9zm0 8.2h4.4c1.6 0 2.5-.8 2.5-2.1s-.9-2.1-2.5-2.1h-4.4v4.2z"
        transform="translate(-1 2)"
      />
      {/* X */}
      <path
        fill="#c8d2e1"
        d="M23.6 8h5.6l2.9 6.6L35 8h5.4l-5.6 10.3L40.6 30h-5.7l-3-7-3.1 7h-5.5l5.9-11.8z"
        transform="translate(-4 2) scale(0.96)"
      />
    </svg>
  );
}

export function BrandLockup({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: size * 0.38 }}>
      <BrandMark size={size} />
      <span
        style={{
          fontFamily: 'var(--font-display), "Big Shoulders", Impact, sans-serif',
          fontWeight: 700,
          fontSize: size * 0.82,
          lineHeight: 1,
          letterSpacing: "0.01em",
          textTransform: "uppercase",
        }}
      >
        Beaconex
      </span>
    </span>
  );
}
