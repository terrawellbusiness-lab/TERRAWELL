/**
 * The signature graphic: a "visibility field" built from the logo's own
 * geometry — concentric arcs (the emblem's sweep), three rising bars
 * (growth), and a leaf curve (the natural green). Drawn as fine line
 * art so it reads as engineering, not decoration.
 */
export function HeroGraphic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 560"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Quiet concentric field */}
      <g stroke="#DCE5DA" strokeWidth="1.25">
        <circle cx="356" cy="290" r="70" />
        <circle cx="356" cy="290" r="120" />
        <circle cx="356" cy="290" r="170" />
        <circle cx="356" cy="290" r="220" />
        <circle cx="356" cy="290" r="270" />
      </g>

      {/* Brand arcs — blue sweep, green leaf curve, gold underline */}
      <path
        d="M 356 70 A 220 220 0 0 1 576 290"
        stroke="#1089C7"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M 186 290 A 170 170 0 0 1 356 120"
        stroke="#5FA32E"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M 236 410 A 170 170 0 0 0 356 460"
        stroke="#DE9A26"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Leaf curve anchored to the green arc */}
      <path
        d="M 186 290 C 186 236 216 196 268 180 C 252 232 224 268 186 290 Z"
        fill="#5FA32E"
        fillOpacity="0.12"
        stroke="#4D8C26"
        strokeWidth="1.5"
      />

      {/* Rising bars at the field's center */}
      <g>
        <rect x="322" y="304" width="18" height="56" rx="3" fill="#4D8C26" />
        <rect x="348" y="276" width="18" height="84" rx="3" fill="#0E6FB0" />
        <rect x="374" y="240" width="18" height="120" rx="3" fill="#10304F" />
      </g>
      <path
        d="M 316 366 H 400"
        stroke="#14293C"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Signal nodes — points where the business becomes visible */}
      <g>
        <circle className="signal-dot" cx="356" cy="70" r="5" fill="#1089C7" />
        <circle
          className="signal-dot"
          cx="235.8"
          cy="169.8"
          r="5"
          fill="#5FA32E"
          style={{ animationDelay: "1.4s" }}
        />
        <circle
          className="signal-dot"
          cx="502"
          cy="164"
          r="4"
          fill="#DE9A26"
          style={{ animationDelay: "2.6s" }}
        />
        <circle
          className="signal-dot"
          cx="146"
          cy="382"
          r="4"
          fill="#0E6FB0"
          style={{ animationDelay: "3.4s" }}
        />
      </g>

      {/* Fine tick marks on the outer ring, like an instrument dial */}
      <g stroke="#B9C7B6" strokeWidth="1.5" strokeLinecap="round">
        <path d="M 356 16 v 10" />
        <path d="M 163 97 l 7 7" />
        <path d="M 86 290 h 10" />
        <path d="M 163 483 l 7 -7" />
        <path d="M 356 564 v -10" />
      </g>
    </svg>
  );
}

/**
 * A quieter variant of the same field used behind dark sections.
 */
export function ArcFieldDark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 600"
      fill="none"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMaxYMid slice"
    >
      <g stroke="#24425E" strokeWidth="1.25">
        <circle cx="760" cy="300" r="120" />
        <circle cx="760" cy="300" r="210" />
        <circle cx="760" cy="300" r="300" />
        <circle cx="760" cy="300" r="390" />
        <circle cx="760" cy="300" r="480" />
      </g>
      <path
        d="M 760 90 A 210 210 0 0 0 550 300"
        stroke="#1089C7"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M 460 300 A 300 300 0 0 0 760 600"
        stroke="#5FA32E"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.4"
      />
      <circle cx="550" cy="300" r="4" fill="#DE9A26" opacity="0.8" />
      <circle cx="760" cy="90" r="4" fill="#1089C7" opacity="0.8" />
    </svg>
  );
}
