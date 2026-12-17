/* ========================================
   NYC UNBOUND — ATTRACTION MODEL
======================================== */

export interface Attraction {
  id: number;
  slug: string;
  name: string;
  category: string;
  borough: string;
  location: string;
  image: string;
  description: string;
  longDescription: string;
  highlights: string[];
}