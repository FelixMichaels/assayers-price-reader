import type { CSSProperties } from "react";

type Grain = { x: number; y: number; r: number; fall: number; drift: number; duration: number; delay: number };

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

// Silt shed by the vial, plus a fainter fall across the whole scene. A fixed seed keeps every render identical.
function makeGrains(): { vial: Grain[]; ambient: Grain[] } {
  const random = seeded(1847);
  const vial = Array.from({ length: 16 }, () => ({
    x: 281 + random() * 10,
    y: 384 + random() * 26,
    r: 0.7 + random() * 0.8,
    fall: 70 + random() * 110,
    drift: -34 + random() * 30,
    duration: 9 + random() * 8,
    delay: -random() * 16,
  }));
  const ambient = Array.from({ length: 20 }, () => ({
    x: 12 + random() * 376,
    y: 190 + random() * 280,
    r: 0.5 + random() * 0.7,
    fall: 40 + random() * 70,
    drift: -12 + random() * 24,
    duration: 18 + random() * 14,
    delay: -random() * 30,
  }));
  return { vial, ambient };
}

const GRAINS = makeGrains();

function grainStyle(grain: Grain): CSSProperties {
  return {
    "--fall": `${grain.fall.toFixed(1)}px`,
    "--drift": `${grain.drift.toFixed(1)}px`,
    "--duration": `${grain.duration.toFixed(1)}s`,
    "--delay": `${grain.delay.toFixed(1)}s`,
  } as CSSProperties;
}

function Grains({ grains, className }: { grains: Grain[]; className: string }) {
  return (
    <g className={className}>
      {grains.map((grain, index) => (
        <circle
          key={index}
          cx={grain.x.toFixed(1)}
          cy={grain.y.toFixed(1)}
          r={grain.r.toFixed(2)}
          style={grainStyle(grain)}
        />
      ))}
    </g>
  );
}

function CoverArt() {
  return (
    <svg
      className="cover-art"
      viewBox="0 0 400 600"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="cv-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060b15" />
          <stop offset="0.42" stopColor="#0c182a" />
          <stop offset="0.7" stopColor="#1a2b43" />
          <stop offset="1" stopColor="#0a121f" />
        </linearGradient>
        <radialGradient id="cv-haze" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#9fb3c8" stopOpacity="0.42" />
          <stop offset="0.55" stopColor="#7f95ad" stopOpacity="0.16" />
          <stop offset="1" stopColor="#7f95ad" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cv-fog" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#b9c7d5" stopOpacity="0.34" />
          <stop offset="0.6" stopColor="#a6b6c6" stopOpacity="0.12" />
          <stop offset="1" stopColor="#a6b6c6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cv-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f6dfa8" stopOpacity="0.9" />
          <stop offset="0.25" stopColor="#e2bf78" stopOpacity="0.35" />
          <stop offset="1" stopColor="#e2bf78" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cv-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d8f4ff" stopOpacity="0.95" />
          <stop offset="0.12" stopColor="#8fd6ff" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#4aa6e0" stopOpacity="0.16" />
          <stop offset="1" stopColor="#4aa6e0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cv-spill" cx="285" cy="396" r="110" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7cc8f5" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#4f9fd4" stopOpacity="0.14" />
          <stop offset="1" stopColor="#4f9fd4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cv-vial" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9faff" />
          <stop offset="1" stopColor="#6cc7f7" />
        </linearGradient>
        <linearGradient id="cv-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d2c43" />
          <stop offset="1" stopColor="#111b2b" />
        </linearGradient>
        <linearGradient id="cv-gate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#192840" />
          <stop offset="1" stopColor="#101a2a" />
        </linearGradient>
        <linearGradient id="cv-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#15233a" />
          <stop offset="1" stopColor="#070c16" />
        </linearGradient>
        <linearGradient id="cv-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a111d" stopOpacity="0" />
          <stop offset="0.55" stopColor="#0a111d" stopOpacity="0.82" />
          <stop offset="1" stopColor="#0a111d" />
        </linearGradient>
        <path id="cv-figure-body" d="M178 414 C172 422 160 426 150 430 C141 434 136 444 134 458 L131 600 L242 600 L238 520 C237 502 236 492 235 484 C243 490 252 496 262 494 C271 491 282 454 290 429 C292 421 291 414 287.5 412 C283 410 278.5 412 278 418 C272 440 262 460 254 467 C248 456 241 446 230 440 C214 432 197 426 192 414 Z" />
        <clipPath id="cv-figure-clip">
          <use href="#cv-figure-body" />
          <ellipse cx="185" cy="393" rx="13" ry="15.5" />
          <circle cx="186" cy="379" r="7" />
          <rect x="179" y="402" width="12" height="16" />
        </clipPath>
      </defs>

      <rect width="400" height="600" fill="url(#cv-sky)" />

      <g className="cv-city" fill="#13213a" opacity="0.75">
        <path d="M0 300 V262 H16 V250 H30 V258 H44 V244 L54 236 L64 244 V262 H80 V240 H90 V300 Z" />
        <path d="M108 300 V214 H112 V196 L120 184 L128 196 V214 H132 V300 Z" />
        <rect x="117" y="200" width="6" height="6" rx="3" fill="#2b3f5c" />
        <path d="M150 300 V254 H170 V244 H188 V256 H214 V238 L226 228 L238 238 V258 H262 V300 Z" />
        <path d="M268 300 V232 H274 V222 H280 V232 H292 V250 H310 V300 Z" />
        <path d="M318 300 V256 H334 V246 L346 238 L358 246 V258 H376 V248 H400 V300 Z" />
      </g>

      <ellipse cx="200" cy="410" rx="290" ry="150" fill="url(#cv-haze)" />

      <g className="cv-gates">
        <rect x="28" y="280" width="64" height="162" fill="url(#cv-stone)" />
        <rect x="308" y="280" width="64" height="162" fill="url(#cv-stone)" />
        <rect x="22" y="272" width="76" height="10" fill="#22334d" />
        <rect x="302" y="272" width="76" height="10" fill="#22334d" />
        <g stroke="#2a3b55" strokeWidth="0.8" opacity="0.8">
          <path d="M28 300 H92 M28 320 H92 M28 340 H92 M28 360 H92 M28 380 H92 M28 400 H92 M28 420 H92" />
          <path d="M308 300 H372 M308 320 H372 M308 340 H372 M308 360 H372 M308 380 H372 M308 400 H372 M308 420 H372" />
          <path d="M50 282 V300 M74 300 V320 M44 320 V340 M70 340 V360 M330 282 V300 M354 300 V320 M324 320 V340 M350 340 V360 M336 380 V400" />
        </g>

        <rect x="92" y="290" width="216" height="9" fill="#16243a" />
        <path d="M92 278 H308" stroke="#2c3e5a" strokeWidth="1.6" />
        <path
          d="M98 278 V290 M116 278 V290 M134 278 V290 M152 278 V290 M170 278 V290 M188 278 V290 M212 278 V290 M230 278 V290 M248 278 V290 M266 278 V290 M284 278 V290 M302 278 V290"
          stroke="#2c3e5a"
          strokeWidth="1"
        />
        <g stroke="#30445f" strokeWidth="1.4" fill="none">
          <circle cx="200" cy="270" r="12" />
          <path d="M200 258 V282 M188 270 H212 M191.5 261.5 L208.5 278.5 M208.5 261.5 L191.5 278.5" strokeWidth="0.9" />
        </g>
        <rect x="197" y="280" width="6" height="11" fill="#22334d" />

        <path d="M92 299 H200 L200 442 H92 Z" fill="url(#cv-gate)" />
        <path d="M200 299 H308 V442 H200 Z" fill="url(#cv-gate)" />
        <g stroke="#283a56" fill="none" strokeLinecap="square">
          <path d="M94 322 H306 M94 348 H306 M94 374 H306 M94 400 H306 M94 424 H306" strokeWidth="3" />
          <path d="M98 436 L194 306 M302 436 L206 306" strokeWidth="2.2" opacity="0.7" />
        </g>
        <path d="M94 299 V442 M306 299 V442" stroke="#2d405e" strokeWidth="3" />
        <path d="M198.5 299 V442 M201.5 299 V442" stroke="#3a5070" strokeWidth="1" />
        <rect x="136" y="428" width="14" height="10" fill="#0c1422" opacity="0.8" />
        <rect x="250" y="428" width="14" height="10" fill="#0c1422" opacity="0.8" />
        <path d="M143 428 V414 M257 428 V414" stroke="#2b3d59" strokeWidth="1.4" />

        <g className="cv-gauge">
          <rect x="52" y="292" width="13" height="150" fill="#7a6944" opacity="0.5" />
          <path
            d="M52 300 H58 M52 308 H56 M52 316 H58 M52 324 H56 M52 332 H62 M52 340 H56 M52 348 H58 M52 356 H56 M52 364 H62 M52 372 H56 M52 380 H58 M52 388 H56 M52 396 H62 M52 404 H56 M52 412 H58 M52 420 H56 M52 428 H62"
            stroke="#c8b582"
            strokeWidth="0.9"
            opacity="0.7"
          />
        </g>

        <rect x="59" y="246" width="2.4" height="27" fill="#2a3b55" />
        <rect x="338.6" y="246" width="2.4" height="27" fill="#2a3b55" />
        <path d="M55 236 H65 L63.5 248 H56.5 Z" fill="#f0d79f" opacity="0.92" />
        <path d="M335 236 H345 L343.5 248 H336.5 Z" fill="#f0d79f" opacity="0.92" />
        <path d="M54 236 L60 230 L66 236 Z M334 236 L340 230 L346 236 Z" fill="#2a3b55" />
      </g>

      <g className="cv-lamps">
        <circle cx="60" cy="242" r="42" fill="url(#cv-lamp)" />
        <circle cx="340" cy="242" r="42" fill="url(#cv-lamp)" />
      </g>

      <g className="cv-fog cv-fog-high">
        <ellipse cx="200" cy="318" rx="250" ry="30" fill="url(#cv-fog)" />
        <ellipse cx="80" cy="346" rx="150" ry="22" fill="url(#cv-fog)" />
        <ellipse cx="330" cy="360" rx="140" ry="20" fill="url(#cv-fog)" />
      </g>

      <rect x="0" y="442" width="400" height="158" fill="url(#cv-water)" />
      <g stroke="#e7c88a" strokeLinecap="round" className="cv-reflect">
        <path d="M54 448 H67 M56 455 H65 M52 462 H66 M57 470 H64 M55 479 H63 M58 489 H62" strokeWidth="1.6" opacity="0.32" />
        <path d="M334 448 H347 M336 455 H345 M332 462 H346 M337 470 H344 M335 479 H343 M338 489 H342" strokeWidth="1.6" opacity="0.32" />
      </g>
      <g stroke="#8aa0b8" strokeLinecap="round" fill="none">
        <path d="M20 456 H90 M118 452 H170 M290 458 H380" strokeWidth="0.8" opacity="0.18" />
        <path d="M40 472 H66 M300 470 H352 M330 488 H372" strokeWidth="0.8" opacity="0.14" />
        <path d="M10 494 H60 M64 512 H104 M290 512 H340" strokeWidth="0.7" opacity="0.1" />
      </g>

      <g className="cv-fog cv-fog-low">
        <ellipse cx="200" cy="440" rx="300" ry="42" fill="url(#cv-fog)" />
        <ellipse cx="300" cy="420" rx="120" ry="26" fill="url(#cv-fog)" />
      </g>

      <g className="cv-figure">
        <rect x="179" y="402" width="12" height="16" fill="#070b14" />
        <use href="#cv-figure-body" fill="#060a13" />
        <ellipse cx="185" cy="393" rx="13" ry="15.5" fill="#060a13" />
        <circle cx="186" cy="379" r="7" fill="#080d18" />
        <path d="M176 419 C176 411 179 406 183.5 405 H186.5 C191 406 194 411 194 419" fill="#0a101c" />
        <g clipPath="url(#cv-figure-clip)">
          <rect x="100" y="360" width="200" height="240" fill="url(#cv-spill)" />
          <path d="M228 437 C242 444 250 454 254 466 C262 458 272 440 278 418" stroke="#9adcff" strokeWidth="1.3" fill="none" opacity="0.5" />
          <path d="M195 384 C199 390 199 398 196 405" stroke="#9adcff" strokeWidth="1" fill="none" opacity="0.4" />
          <path d="M190 374 C193 377 193.5 381 192 384" stroke="#9adcff" strokeWidth="0.9" fill="none" opacity="0.35" />
        </g>
        <path d="M134 458 C136 444 141 434 150 430" stroke="#5d7695" strokeWidth="0.8" fill="none" opacity="0.35" />
        <path d="M172 388 C171 382 174 377 179 375" stroke="#5d7695" strokeWidth="0.7" fill="none" opacity="0.3" />
      </g>

      <g className="cv-vial">
        <circle className="cv-vial-glow" cx="285" cy="394" r="78" fill="url(#cv-glow)" />
        <rect x="281.5" y="370" width="7" height="6" rx="1.2" fill="#8c7a55" />
        <rect x="280" y="375" width="10" height="38" rx="3.5" fill="#b9e8ff" opacity="0.25" stroke="#d7f4ff" strokeWidth="0.7" />
        <rect x="281.6" y="388" width="6.8" height="23.5" rx="2.6" fill="url(#cv-vial)" />
        <path d="M282.6 378 V410" stroke="#ffffff" strokeWidth="0.8" opacity="0.55" />
        <path d="M279 408.5 C283 407 287.5 407 291 408.5 L290.4 414 C287 412.6 283 412.6 279.6 414 Z" fill="#070c17" />
        <path d="M279.2 408.4 C283 407 287.5 407 290.8 408.4" stroke="#9adcff" strokeWidth="0.6" fill="none" opacity="0.6" />
      </g>

      <Grains grains={GRAINS.ambient} className="cv-silt cv-silt-ambient" />
      <Grains grains={GRAINS.vial} className="cv-silt cv-silt-vial" />

      <g className="cv-fog cv-fog-front">
        <ellipse cx="140" cy="560" rx="260" ry="46" fill="url(#cv-fog)" />
        <ellipse cx="330" cy="584" rx="200" ry="38" fill="url(#cv-fog)" />
      </g>
      <rect x="0" y="470" width="400" height="130" fill="url(#cv-base)" />
    </svg>
  );
}

export function Cover() {
  return (
    <section className="cover" aria-labelledby="book-title">
      <div
        className="cover-scene"
        role="img"
        aria-label="Maren Thale, seen from behind, holds up a vial of glowing blue silt before the tide gates of Lantrow, in fog."
      >
        <CoverArt />
      </div>
      <h1 className="cover-title" id="book-title">
        <span className="cover-title-the">The</span>
        <span className="cover-title-line">Assayer&rsquo;s</span>
        <span className="cover-title-line">Price</span>
      </h1>
      <p className="cover-author">
        <span className="visually-hidden">by </span>M. L.
      </p>
    </section>
  );
}
