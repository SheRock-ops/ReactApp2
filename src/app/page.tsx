/* ========================================
   NYC UNBOUND — ATTRACTIONS PAGE
   Discover the City's Iconic Landmarks
======================================== */

import type { Metadata } from "next";
import FeaturedAttractions from "@/components/FeaturedAttractions";

// Define page metadata.
export const metadata: Metadata = {
  title: "Explore Attractions | NYC UNBOUND",
  description:
    "Discover iconic landmarks, hidden gems, and unforgettable attractions across New York City.",
};

// Render the Attractions page.
export default function AttractionsPage() {
  return (
    <main>
      <FeaturedAttractions />
    </main>
  );
}