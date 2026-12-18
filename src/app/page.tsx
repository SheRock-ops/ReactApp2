/* ========================================
   NYC UNBOUND — HOMEPAGE
   One City. Five Boroughs. Infinite Stories.
   Route: /
======================================== */

// Import the Next.js Metadata type for page-specific SEO.
import type { Metadata } from "next";

// Import reusable homepage components.
import Hero from "@/components/Hero";
import CityStats from "@/components/CityStats";
import FeaturedAttractions from "@/components/FeaturedAttractions";

/* ========================================
   HOMEPAGE METADATA & SEO
======================================== */

// Define the homepage title and description.
export const metadata: Metadata = {
  title: "NYC UNBOUND | The Ultimate City Experience",
  description:
    "One City. Five Boroughs. Infinite Stories. Discover iconic landmarks, vibrant neighborhoods, hidden gems, and extraordinary experiences across New York City.",
};

/* ========================================
   HOMEPAGE COMPONENT
======================================== */

/**
 * Serves as the main entry point of NYC UNBOUND.
 *
 * Combines reusable components to introduce the city,
 * showcase its unique identity, and highlight popular
 * attractions.
 *
 * Demonstrates React component composition and
 * separation of concerns using Next.js App Router.
 */
export default function HomePage() {
  return (
    <main>

      {/* ========================================
          HERO SECTION
      ======================================== */}

      {/* Introduce the application and its signature branding. */}

      <Hero />

      {/* ========================================
          CITY STATISTICS
      ======================================== */}

      {/* Display key statistics highlighting New York City. */}

      <CityStats />

      {/* ========================================
          FEATURED ATTRACTIONS
      ======================================== */}

      {/* Showcase iconic destinations and interactive favorites. */}

      <FeaturedAttractions />

    </main>
  );
}