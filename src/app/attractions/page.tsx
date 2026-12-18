/* ========================================
   NYC UNBOUND — ATTRACTIONS PAGE
   Destination Discovery & Exploration
   Route: /attractions
======================================== */

// Import the Next.js Metadata type for type-safe SEO configuration.
import type { Metadata } from "next";

// Import the reusable attractions collection component.
import FeaturedAttractions from "../../components/FeaturedAttractions";

/* ========================================
   PAGE METADATA & SEO
======================================== */

// Define page-specific metadata using the Next.js Metadata API.
// The title and description help identify the page in browser
// tabs and provide information for search engines.
export const metadata: Metadata = {
  title: "Explore Attractions | NYC UNBOUND",
  description:
    "Discover iconic landmarks, extraordinary experiences, and unforgettable destinations across New York City.",
};

/* ========================================
   ATTRACTIONS PAGE COMPONENT
======================================== */

/**
 * Displays the main attractions exploration page.
 *
 * Uses the reusable FeaturedAttractions component
 * to present New York City's iconic destinations.
 *
 * Next.js App Router automatically associates this
 * page with the /attractions route.
 *
 * This page can render as a Server Component while
 * supporting interactive child Client Components.
 */
export default function AttractionsPage() {
  return (

    // Semantic main element identifies the primary page content.
    <main>

      {/* Render the reusable attractions collection. */}

      <FeaturedAttractions />

    </main>
  );
}