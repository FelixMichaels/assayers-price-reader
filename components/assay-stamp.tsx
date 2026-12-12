export function AssayStamp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 160" width="160" height="160" aria-hidden="true" focusable="false">
      <defs>
        <path id="stamp-ring" d="M80 80 m-56 0 a56 56 0 1 1 112 0 a56 56 0 1 1 -112 0" />
        <filter id="stamp-wear" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.45"
            result="speckle"
          />
          <feComposite in="SourceGraphic" in2="speckle" operator="in" />
        </filter>
      </defs>
      <g className="stamp-ink" filter="url(#stamp-wear)">
        <circle cx="80" cy="80" r="75" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="80" cy="80" r="69" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="80" cy="80" r="44" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <text className="stamp-text" fill="currentColor">
          <textPath href="#stamp-ring" textLength="346" lengthAdjust="spacing">
            THE LANTROW ASSAY OFFICE · SEALED LEDGER ·
          </textPath>
        </text>
        <path d="M74 50 H86 V55 H74 Z" fill="currentColor" opacity="0.8" />
        <path d="M73 57 H87 V100 A7 7 0 0 1 73 100 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path className="stamp-silt" d="M75.5 80 H84.5 V100 A4.5 4.5 0 0 1 75.5 100 Z" />
        <path d="M58 79 L62 83 L58 87 L54 83 Z M102 79 L106 83 L102 87 L98 83 Z" fill="currentColor" />
        <path d="M64 114 H96" stroke="currentColor" strokeWidth="0.8" />
      </g>
    </svg>
  );
}
