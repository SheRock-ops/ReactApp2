import type { Metadata } from "next";
import FeaturedAttractions from "../../components/FeaturedAttractions";

export const metadata: Metadata = {
  title: "Explore Attractions | NYC UNBOUND",
  description:
    "Discover iconic landmarks, extraordinary experiences, and unforgettable destinations across New York City.",
};

export default function AttractionsPage() {
  return (
    <main>
      <FeaturedAttractions />
    </main>
  );
}