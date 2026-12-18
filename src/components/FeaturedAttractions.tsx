"use client";

/* ========================================
   NYC UNBOUND — FEATURED ATTRACTIONS
   Dynamic Navigation & Personal Favorites
======================================== */

// Next.js components for optimized images and internal navigation.
import Image from "next/image";
import Link from "next/link";

// Custom hook for managing persistent favorite attractions.
import useFavorites from "../hooks/useFavorites";

// Centralized attraction dataset shared across the application.
import { attractions } from "../data/attractions";

// Component-scoped styles for the attraction cards and layout.
import styles from "./FeaturedAttractions.module.css";

/* ========================================
   FEATURED ATTRACTIONS COMPONENT
======================================== */

/**
 * Displays a responsive collection of iconic NYC attractions.
 * Uses a client component to support interactive favorites,
 * browser storage, and dynamic user interactions.
 */
export default function FeaturedAttractions() {

  // Retrieve favorite operations and storage initialization status.
  const {
    isFavorite,
    toggleFavorite,
    isLoaded,
  } = useFavorites();

  return (
    <section
      id="featured-attractions"
      className={styles.section}
    >
      <div className="container">

        {/* ========================================
            SECTION INTRODUCTION
        ======================================== */}

        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            Extraordinary Experiences
          </span>

          <h2>
            Discover the <span>Icons.</span>
          </h2>

          <div className={styles.divider} />

          <p>
            From legendary landmarks to unforgettable
            experiences, discover the destinations that
            define New York City.
          </p>
        </div>

        {/* ========================================
            DYNAMIC ATTRACTION GRID
        ======================================== */}

        <div className={styles.attractionsGrid}>
          {attractions.map((attraction) => {

            // Determine whether the current attraction is saved.
            const saved = isFavorite(attraction.id);

            return (
              <article
                key={attraction.id}
                className={styles.card}
              >

                {/* ========================================
                    OPTIMIZED ATTRACTION IMAGE
                ======================================== */}

                <div className={styles.imageWrapper}>

                  {/* Responsive image sizing improves image delivery. */}

                  <Image
                    src={attraction.image}
                    alt={attraction.name}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
                    className={styles.image}
                  />

                  {/* Display the destination category. */}

                  <span className={styles.category}>
                    {attraction.category}
                  </span>

                  {/* ========================================
                      INTERACTIVE FAVORITES BUTTON
                  ======================================== */}

                  {/* 
                    Toggle the attraction's saved status.
                    Disable interaction until localStorage is loaded.
                    ARIA attributes communicate the button state.
                  */}

                  <button
                    type="button"
                    className={`${styles.favoriteButton} ${
                      saved ? styles.activeFavorite : ""
                    }`}
                    disabled={!isLoaded}
                    onClick={() =>
                      toggleFavorite({
                        id: attraction.id,
                        name: attraction.name,
                        borough: attraction.borough,
                        image: attraction.image,
                        description: attraction.description,
                      })
                    }
                    aria-label={`Favorite ${attraction.name}`}
                    aria-pressed={saved}
                    title={
                      saved
                        ? "Remove from Favorites"
                        : "Add to Favorites"
                    }
                  >

                    {/* Display a filled or outlined heart based on state. */}

                    <i
                      className={
                        saved
                          ? "bi bi-heart-fill"
                          : "bi bi-heart"
                      }
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {/* ========================================
                    ATTRACTION INFORMATION
                ======================================== */}

                <div className={styles.cardContent}>

                  {/* Display the geographical location. */}

                  <div className={styles.location}>
                    <i
                      className="bi bi-geo-alt-fill"
                      aria-hidden="true"
                    />

                    {attraction.location}
                  </div>

                  {/* Display the attraction name and short description. */}

                  <h3>{attraction.name}</h3>

                  <p>{attraction.description}</p>

                  {/* ========================================
                      DYNAMIC ATTRACTION NAVIGATION
                  ======================================== */}

                  {/*
                    Construct the destination URL using its unique slug.
                    Next.js Link enables client-side navigation to the
                    corresponding dynamic attraction details page.
                  */}

                  <Link
                    href={`/attractions/${attraction.slug}`}
                    className={styles.exploreLink}
                    aria-label={`Explore ${attraction.name}`}
                  >
                    Explore Attraction

                    <i
                      className="bi bi-arrow-right"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* ========================================
            EXPLORE ALL ATTRACTIONS
        ======================================== */}

        {/* Navigate to the complete attractions collection. */}

        <div className={styles.sectionBottom}>
          <Link
            href="/attractions"
            className={styles.viewAllButton}
          >
            View All Attractions

            <i
              className="bi bi-arrow-right"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}