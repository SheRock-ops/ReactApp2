/* ========================================
   NYC UNBOUND — CUSTOM LOGO
   Reusable SVG brand identity
======================================== */

export default function Logo() {
  return (
    <div className="nyc-logo">

      {/* Custom New York skyline emblem */}
      <svg
        width="60"
        height="60"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="30"
          stroke="#D4AF37"
          strokeWidth="1.5"
        />

        <g
          stroke="#D4AF37"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M8 49H56" />
          <path d="M11 49V33H19V49" />
          <path d="M19 49V24H27V49" />
          <path d="M27 49V15H37V49" />
          <path d="M32 15V6" />
          <path d="M37 49V23H45V49" />
          <path d="M45 49V34H53V49" />

          <path d="M15 38V43" />
          <path d="M23 29V34" />
          <path d="M23 39V44" />
          <path d="M32 21V27" />
          <path d="M32 32V38" />
          <path d="M32 43V49" />
          <path d="M41 29V34" />
          <path d="M41 39V44" />
          <path d="M49 39V44" />
        </g>
      </svg>

      {/* Application name and tagline */}
      <div className="logo-text">
        <span className="logo-title">
          NYC UNBOUND
        </span>

        <span className="logo-tagline">
          THE ULTIMATE CITY EXPERIENCE
        </span>
      </div>

    </div>
  );
}