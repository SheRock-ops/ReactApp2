/* ========================================
   NYC UNBOUND — CUSTOM LOGO
   Reusable SVG Brand Identity
   New York Skyline & Royal Gold Emblem
======================================== */

/**
 * Renders the reusable NYC UNBOUND brand identity.
 * Combines a custom SVG skyline emblem with the
 * application name and signature tagline.
 *
 * SVG graphics maintain visual clarity when scaled
 * across different screen sizes and resolutions.
 *
 * This component does not require client-side state
 * or event handlers and can render as a Server Component.
 */
export default function Logo() {
  return (
    <div className="nyc-logo">

      {/* ========================================
          CUSTOM SVG SKYLINE EMBLEM
      ======================================== */}

      {/*
        The viewBox defines the internal coordinate system.
        SVG dimensions control the displayed logo size.
        The decorative emblem is hidden from assistive
        technologies because the brand name appears as text.
      */}

      <svg
        width="60"
        height="60"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >

        {/* Circular royal gold border surrounding the skyline. */}

        <circle
          cx="32"
          cy="32"
          r="30"
          stroke="#D4AF37"
          strokeWidth="1.5"
        />

        {/* ========================================
            SKYLINE VECTOR GEOMETRY
        ======================================== */}

        {/*
          Group SVG paths to share consistent stroke styling.
          Royal gold represents the application's premium
          visual identity.
        */}

        <g
          stroke="#D4AF37"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        >

          {/* Horizontal foundation of the city skyline. */}

          <path d="M8 49H56" />

          {/* Building outlines and central skyscraper spire. */}

          <path d="M11 49V33H19V49" />
          <path d="M19 49V24H27V49" />
          <path d="M27 49V15H37V49" />
          <path d="M32 15V6" />
          <path d="M37 49V23H45V49" />
          <path d="M45 49V34H53V49" />

          {/* Architectural window details across the skyline. */}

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

      {/* ========================================
          APPLICATION BRAND TYPOGRAPHY
      ======================================== */}

      {/* Display the application name and signature tagline. */}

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