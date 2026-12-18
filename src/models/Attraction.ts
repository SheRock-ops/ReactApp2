/* ========================================
   NYC UNBOUND — ATTRACTION MODEL
   Defines the structure of NYC destinations.
======================================== */

// Ensures consistent and type-safe attraction data
// throughout the application.
export interface Attraction {

  // Unique numerical identifier for each attraction.
  id: number;

  // URL-friendly identifier used for dynamic routing.
  slug: string;

  // Official name of the attraction.
  name: string;

  // Classification of the destination or experience.
  category: string;

  // New York City borough associated with the attraction.
  borough: string;

  // Specific geographical location of the attraction.
  location: string;

  // Image path used by the Next.js Image component.
  image: string;

  // Short description displayed on attraction cards.
  description: string;

  // Extended description displayed on the details page.
  longDescription: string;

  // Collection of notable experiences and must-see features.
  highlights: string[];
}