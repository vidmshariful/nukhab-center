/* Reusable brand SVG symbols: square-Kufic mark, 8-point khatim emblem, girih pattern. */
export function SvgDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
    >
      <defs>
        <g id="ncb-mark">
          <rect
            x="3"
            y="3"
            width="94"
            height="94"
            rx="6"
            fill="none"
            stroke="#C0902E"
            strokeWidth="5"
          />
          <rect
            x="16"
            y="16"
            width="68"
            height="68"
            rx="2"
            fill="none"
            stroke="#C0902E"
            strokeWidth="3"
          />
          <g fill="#15343B">
            <rect x="28" y="28" width="10" height="34" />
            <rect x="28" y="28" width="30" height="10" />
            <rect x="48" y="38" width="10" height="24" />
            <rect x="28" y="62" width="44" height="10" />
            <rect x="62" y="28" width="10" height="34" />
            <rect x="62" y="28" width="10" height="10" />
          </g>
        </g>
        <g id="khatim">
          <path
            d="M50 4 61 24 84 16 76 39 96 50 76 61 84 84 61 76 50 96 39 76 16 84 24 61 4 50 24 39 16 16 39 24Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle
            cx="50"
            cy="50"
            r="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </g>
        <pattern
          id="girih"
          width="120"
          height="120"
          patternUnits="userSpaceOnUse"
        >
          <g fill="none" stroke="#E2C079" strokeWidth="1.2">
            <path d="M60 0 90 30 60 60 30 30Z" />
            <path d="M60 60 90 90 60 120 30 90Z" />
            <path d="M0 60 30 30 60 60 30 90Z" />
            <path d="M60 60 90 30 120 60 90 90Z" />
            <circle cx="60" cy="60" r="10" />
          </g>
        </pattern>
      </defs>
    </svg>
  );
}
