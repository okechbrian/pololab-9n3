'use client';

interface SpannerLabMarkProps {
  size?: number;
  className?: string;
}

/**
 * Bespoke SpannerLab geometric emblem:
 * Chamfered technical hex badge enclosing an open-jaw forged spanner
 * locked onto a calibrated torque-vermilion hex bolt.
 */
export function SpannerLabEmblem({
  size = 32,
  className = '',
}: SpannerLabMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Chamfered Industrial Chassis Badge */}
      <path
        d="M10 2.5H26L33.5 10V26L26 33.5H10L2.5 26V10L10 2.5Z"
        fill="var(--brand-badge-bg)"
        stroke="var(--brand-badge-ring)"
        strokeWidth="1.5"
      />
      {/* Subtle Inner Calibration Corner Ticks */}
      <path
        d="M6.5 12V8.5L8.5 6.5H12M24 6.5H27.5L29.5 8.5V12M29.5 24V27.5L27.5 29.5H24M12 29.5H8.5L6.5 27.5V24"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Forged Open-End Spanner Silhouette */}
      <path
        d="M23.6 9.8C21.5 8.5 18.7 9 17.2 10.9C16.2 12.1 16 13.7 16.4 15.1L9.6 21.9C8.6 22.9 8.6 24.5 9.6 25.5L10.5 26.4C11.5 27.4 13.1 27.4 14.1 26.4L20.9 19.6C22.3 20 23.9 19.8 25.1 18.8C27 17.3 27.5 14.5 26.2 12.4L23.5 15.1L20.9 12.5L23.6 9.8Z"
        fill="#F8FAFC"
      />
      {/* Calibrated Torque-Vermilion Hex Nut Locked in Spanner Jaw */}
      <path
        d="M23.5 10.6L25.4 11.7V13.9L23.5 15L21.6 13.9V11.7L23.5 10.6Z"
        fill="var(--accent-control)"
      />
      {/* Precision Handle Pin Dot */}
      <circle cx="11.9" cy="24.1" r="1.2" fill="var(--brand-badge-bg)" />
    </svg>
  );
}

export function SpannerLabWordmark({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <span className="inline-flex items-baseline gap-0.5 select-none">
      <span className="font-display text-[17px] font-bold tracking-tight text-[var(--ink-primary)]">
        Spanner
      </span>
      <span className="font-display text-[17px] font-bold tracking-tight text-[var(--accent-primary)]">
        Lab
      </span>
      {!compact && (
        <span className="ml-1 rounded border border-[var(--accent-control)]/35 bg-[var(--accent-control)]/10 px-1 py-0.2 font-mono text-[8.5px] font-bold tracking-wider text-[var(--accent-control)] uppercase">
          3D
        </span>
      )}
    </span>
  );
}
