/* ========================================
   NYC UNBOUND — ATTRACTION DATA
   Centralized destination information for
   attraction cards and dynamic detail pages.
======================================== */

// Import the attraction model for type-safe destination data.
import type { Attraction } from "../models/Attraction";

/* ========================================
   CENTRALIZED ATTRACTION COLLECTION
======================================== */

// Each attraction contains a unique ID, URL-friendly slug,
// destination information, image path, and visitor highlights.
export const attractions: Attraction[] = [

  /* ========================================
     01 — STATUE OF LIBERTY
  ======================================== */

  {
    id: 1,
    slug: "statue-of-liberty",
    name: "Statue of Liberty",
    category: "Historic Landmark",
    borough: "Manhattan",
    location: "Liberty Island",
    image: "/images/statue-of-liberty.jpg",
    description:
      "Discover the timeless symbol of freedom, hope, and opportunity standing proudly above New York Harbor.",
    longDescription:
      "Standing majestically in New York Harbor, the Statue of Liberty represents freedom, democracy, and the enduring spirit of opportunity. A gift from France to the United States, this extraordinary monument has welcomed generations of visitors and immigrants since 1886. Explore Liberty Island, discover its remarkable history, and experience spectacular views of the Manhattan skyline.",
    highlights: [
      "Liberty Island",
      "Statue of Liberty Museum",
      "New York Harbor views",
      "Pedestal observation area",
      "Ellis Island",
      "Scenic ferry experience",
    ],
  },

  /* ========================================
     02 — EMPIRE STATE BUILDING
  ======================================== */

  {
    id: 2,
    slug: "empire-state-building",
    name: "Empire State Building",
    category: "Architecture",
    borough: "Manhattan",
    location: "Midtown Manhattan",
    image: "/images/empire-state.jpg",
    description:
      "Rise above the city and experience breathtaking panoramic views from an architectural masterpiece.",
    longDescription:
      "An enduring symbol of New York City's ambition and architectural brilliance, the Empire State Building has defined the Manhattan skyline since 1931. Experience its magnificent Art Deco design, immersive historical exhibits, and extraordinary observation decks overlooking the city that never sleeps.",
    highlights: [
      "86th-floor observatory",
      "102nd-floor observation deck",
      "Art Deco architecture",
      "Interactive historical exhibits",
      "Panoramic skyline views",
      "Nighttime city experiences",
    ],
  },

  /* ========================================
     03 — CENTRAL PARK
  ======================================== */

  {
    id: 3,
    slug: "central-park",
    name: "Central Park",
    category: "Nature & Leisure",
    borough: "Manhattan",
    location: "Central Manhattan",
    image: "/images/central-park.jpg",
    description:
      "Escape the urban rhythm and discover a spectacular green sanctuary in the heart of Manhattan.",
    longDescription:
      "Spanning approximately 843 acres in the heart of Manhattan, Central Park offers an extraordinary escape from the city's vibrant streets. Discover picturesque lakes, historic bridges, peaceful gardens, scenic walking trails, and cultural landmarks that make this urban oasis one of the world's most celebrated public parks.",
    highlights: [
      "Bethesda Terrace and Fountain",
      "Bow Bridge",
      "The Mall",
      "Strawberry Fields",
      "Central Park Zoo",
      "Jacqueline Kennedy Onassis Reservoir",
    ],
  },

  /* ========================================
     04 — BROOKLYN BRIDGE
  ======================================== */

  {
    id: 4,
    slug: "brooklyn-bridge",
    name: "Brooklyn Bridge",
    category: "Historic Landmark",
    borough: "Brooklyn & Manhattan",
    location: "East River",
    image: "/images/brooklyn-bridge.jpg",
    description:
      "Journey across one of the world's most iconic bridges and experience unforgettable skyline views.",
    longDescription:
      "Connecting Manhattan and Brooklyn since 1883, the Brooklyn Bridge stands as a remarkable achievement of engineering and architectural innovation. Walk along its iconic pedestrian promenade, admire its Gothic-inspired towers, and discover breathtaking perspectives of the East River and New York City's legendary skyline.",
    highlights: [
      "Pedestrian promenade",
      "Manhattan skyline views",
      "Gothic-inspired stone towers",
      "Brooklyn Bridge Park",
      "DUMBO neighborhood",
      "Sunrise and sunset photography",
    ],
  },

  /* ========================================
     05 — TIMES SQUARE
  ======================================== */

  {
    id: 5,
    slug: "times-square",
    name: "Times Square",
    category: "Entertainment",
    borough: "Manhattan",
    location: "Midtown Manhattan",
    image: "/images/times-square.jpg",
    description:
      "Immerse yourself in dazzling lights, Broadway excitement, and the electric energy of New York City.",
    longDescription:
      "Experience the extraordinary energy of Times Square, where illuminated billboards, world-famous theaters, entertainment, and global culture converge. Known as the Crossroads of the World, this legendary destination captures the vibrant personality and unmistakable excitement of New York City.",
    highlights: [
      "Broadway Theater District",
      "Iconic digital billboards",
      "TKTS Red Steps",
      "Entertainment and shopping",
      "New Year's Eve celebrations",
      "Nighttime photography",
    ],
  },
];

/* ========================================
   ATTRACTION LOOKUP BY SLUG
======================================== */

/**
 * Retrieves an attraction using its URL-friendly slug.
 * Supports dynamic Next.js routes and page metadata.
 *
 * @param slug - Unique URL identifier of the attraction.
 * @returns The matching attraction or undefined.
 */
export function getAttractionBySlug(
  slug: string
): Attraction | undefined {
  return attractions.find(
    (attraction) => attraction.slug === slug
  );
}

/* ========================================
   ATTRACTION LOOKUP BY ID
======================================== */

/**
 * Retrieves an attraction using its numerical identifier.
 * Provides a reusable lookup function for application components.
 *
 * @param id - Unique numerical identifier of the attraction.
 * @returns The matching attraction or undefined.
 */
export function getAttractionById(
  id: number
): Attraction | undefined {
  return attractions.find(
    (attraction) => attraction.id === id
  );
}