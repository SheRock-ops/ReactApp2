/* ========================================
   NYC UNBOUND — FIVE BOROUGHS
   Five Boroughs. Infinite Stories.
   Route: /boroughs
======================================== */

// Import Next.js utilities for SEO, image optimization,
// and client-side navigation.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

// Import page-specific styles using CSS Modules.
import styles from "./boroughs.module.css";

/* ========================================
   PAGE METADATA & SEO
======================================== */

// Define page-specific metadata to improve search engine
// discoverability and identify the page in browser tabs.
export const metadata: Metadata = {
  title: "Explore the Five Boroughs | NYC UNBOUND",
  description:
    "Discover the unique culture, iconic landmarks, and extraordinary experiences of New York City's five boroughs.",
};

/* ========================================
   BOROUGH DESTINATION DATA
======================================== */

// Store borough information in a centralized data collection.
// Each object contains a unique identifier, branding information,
// image path, Bootstrap icon, description, and destination highlights.
//
// Separating data from presentation improves maintainability
// and supports dynamic rendering of reusable card layouts.
const boroughs = [

  // Manhattan — iconic landmarks and metropolitan culture.
  {
    id: 1,
    name: "Manhattan",
    tagline: "The Heart of the City",
    image: "/images/manhattan.jpg",
    icon: "bi-buildings",
    description:
      "Where towering skyscrapers meet world-class culture. Experience iconic landmarks, Broadway performances, luxury shopping, and the extraordinary energy of New York City.",
    highlights: [
      "Times Square",
      "Central Park",
      "Empire State Building",
      "Broadway",
    ],
  },

  // Brooklyn — creativity, architecture, and waterfront experiences.
  {
    id: 2,
    name: "Brooklyn",
    tagline: "Where Creativity Lives",
    image: "/images/brooklyn.jpg",
    icon: "bi-camera",
    description:
      "Discover artistic neighborhoods, breathtaking waterfront views, historic architecture, independent cafés, and a vibrant creative community.",
    highlights: [
      "Brooklyn Bridge",
      "DUMBO",
      "Coney Island",
      "Prospect Park",
    ],
  },

  // Queens — international culture and diverse neighborhoods.
  {
    id: 3,
    name: "Queens",
    tagline: "A World Within a City",
    image: "/images/queens.jpg",
    icon: "bi-globe-americas",
    description:
      "Explore an extraordinary blend of cultures, international cuisine, beautiful parks, and diverse neighborhoods that celebrate the world in one borough.",
    highlights: [
      "Flushing Meadows",
      "Unisphere",
      "MoMA PS1",
      "Rockaway Beach",
    ],
  },

  // The Bronx — music, sports, and cultural heritage.
  {
    id: 4,
    name: "The Bronx",
    tagline: "The Rhythm of New York",
    image: "/images/bronx.jpg",
    icon: "bi-music-note-beamed",
    description:
      "The birthplace of hip-hop and home to legendary baseball, remarkable gardens, rich cultural heritage, and unforgettable community spirit.",
    highlights: [
      "Yankee Stadium",
      "Bronx Zoo",
      "New York Botanical Garden",
      "Arthur Avenue",
    ],
  },

  // Staten Island — scenic landscapes and historic destinations.
  {
    id: 5,
    name: "Staten Island",
    tagline: "Beyond the Urban Horizon",
    image: "/images/staten-island.jpg",
    icon: "bi-water",
    description:
      "Escape the bustling streets and discover scenic waterfronts, peaceful green spaces, historic villages, and spectacular views of New York Harbor.",
    highlights: [
      "Staten Island Ferry",
      "Snug Harbor",
      "Historic Richmond Town",
      "Staten Island Greenbelt",
    ],
  },
];

/* ========================================
   BOROUGHS PAGE COMPONENT
======================================== */

/**
 * Displays New York City's five boroughs through
 * dynamically generated destination cards.
 *
 * Uses Next.js App Router, optimized images,
 * nested list rendering, and reusable card layouts.
 *
 * This page does not require client-side state or
 * event handlers and can render as a Server Component.
 */
export default function BoroughsPage() {
  return (
    <main className={styles.boroughsPage}>

      {/* ========================================
          BOROUGHS HERO SECTION
      ======================================== */}

      {/* Introduce the five boroughs and their unique identities. */}

      <section className={styles.pageHero}>
        <div className="container">
          <span className={styles.eyebrow}>
            <i className="bi bi-geo-alt-fill"></i>
            {" "}DISCOVER NEW YORK CITY
          </span>

          <h1>
            Five Boroughs.
            <span> Infinite Stories.</span>
          </h1>

          <div className={styles.goldDivider}></div>

          <p>
            Five extraordinary destinations. Five distinct identities.
            One unforgettable city. Discover the places, people, and
            experiences that make New York unlike anywhere else.
          </p>
        </div>
      </section>

      {/* ========================================
          BOROUGH DESTINATION COLLECTION
      ======================================== */}

      <section className={styles.boroughsSection}>
        <div className="container">

          {/* Introduce the borough exploration section. */}

          <div className={styles.sectionHeading}>
            <span>BEYOND THE SKYLINE</span>

            <h2>Explore the Five Boroughs</h2>

            <div className={styles.goldDivider}></div>

            <p>
              Every borough has a story. Find yours.
            </p>
          </div>

          {/* ========================================
              DYNAMIC BOROUGH CARD GRID
          ======================================== */}

          {/*
            Generate one destination card for each borough.
            Unique IDs allow React to identify individual
            elements during list reconciliation.
          */}

          <div className={styles.boroughGrid}>
            {boroughs.map((borough) => (
              <article
                key={borough.id}
                className={styles.boroughCard}
              >

                {/* ========================================
                    BOROUGH IMAGE & VISUAL IDENTITY
                ======================================== */}

                <div className={styles.imageWrapper}>

                  {/*
                    Use Next.js Image for image optimization.
                    The fill property adapts the image to its container.
                    Responsive sizes describe the expected display width
                    on mobile and larger screens.
                  */}

                  <Image
                    src={borough.image}
                    alt={borough.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={styles.boroughImage}
                  />

                  {/* Apply a visual overlay to the destination image. */}

                  <div className={styles.imageOverlay}></div>

                  {/* Display the borough's formatted sequence number. */}

                  <span className={styles.boroughNumber}>
                    0{borough.id}
                  </span>

                  {/* Display the borough name and signature tagline. */}

                  <div className={styles.imageTitle}>
                    <h2>{borough.name}</h2>
                    <p>{borough.tagline}</p>
                  </div>
                </div>

                {/* ========================================
                    BOROUGH INFORMATION & HIGHLIGHTS
                ======================================== */}

                <div className={styles.cardContent}>

                  {/* Dynamically assign the borough's Bootstrap icon. */}

                  <div className={styles.boroughIcon}>
                    <i className={`bi ${borough.icon}`}></i>
                  </div>

                  {/* Display the destination description. */}

                  <p className={styles.description}>
                    {borough.description}
                  </p>

                  <h3 className={styles.highlightTitle}>
                    Must-See Highlights
                  </h3>

                  {/*
                    Use nested array mapping to render the highlights
                    associated with each borough.
                    Semantic list elements organize related destinations.
                  */}

                  <ul className={styles.highlights}>
                    {borough.highlights.map((highlight) => (
                      <li key={highlight}>
                        <i className="bi bi-check-circle-fill"></i>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {/* Navigate to the main attractions collection. */}

                  <Link
                    href="/attractions"
                    className={styles.exploreButton}
                  >
                    Explore Attractions
                    <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          TRAVEL PLANNING CALL TO ACTION
      ======================================== */}

      {/* Encourage visitors to create a personalized itinerary. */}

      <section className={styles.ctaSection}>
        <div className="container">
          <i className={`bi bi-airplane ${styles.ctaIcon}`}></i>

          <h2>Your New York Adventure Awaits.</h2>

          <p>
            From Manhattan&apos;s iconic skyline to Staten Island&apos;s
            peaceful shores, your next extraordinary experience
            starts here.
          </p>

          {/* Navigate to the interactive travel planning page. */}

          <Link href="/plan" className={styles.ctaButton}>
            <i className="bi bi-calendar-check"></i>
            Plan Your Visit
          </Link>
        </div>
      </section>
    </main>
  );
}