type Props = { className?: string };

export function OrnamentRule({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 120 12" width="120" height="12" aria-hidden="true" focusable="false">
      <path d="M2 6 L48 5.35 L48 6.65 Z" fill="currentColor" />
      <path d="M118 6 L72 5.35 L72 6.65 Z" fill="currentColor" />
      <circle cx="52.5" cy="6" r="1" fill="currentColor" />
      <circle cx="67.5" cy="6" r="1" fill="currentColor" />
      <path d="M60 1.6 L64.4 6 L60 10.4 L55.6 6 Z" fill="none" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="60" cy="6" r="1.35" fill="currentColor" />
    </svg>
  );
}

export function VialMark({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 20 34" width="20" height="34" aria-hidden="true" focusable="false">
      <rect x="7" y="1" width="6" height="4" rx="1" fill="currentColor" opacity="0.75" />
      <path
        d="M6.5 6 H13.5 V27 A3.5 3.5 0 0 1 6.5 27 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path className="vial-silt" d="M7.6 17 H12.4 V27 A2.4 2.4 0 0 1 7.6 27 Z" />
    </svg>
  );
}

export function EndMark({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 30 22" width="30" height="22" aria-hidden="true" focusable="false">
      <path d="M15 1.5 L19 5.5 L15 9.5 L11 5.5 Z" fill="currentColor" />
      <path d="M7 12 L10 15 L7 18 L4 15 Z" fill="currentColor" opacity="0.7" />
      <path d="M23 12 L26 15 L23 18 L20 15 Z" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
