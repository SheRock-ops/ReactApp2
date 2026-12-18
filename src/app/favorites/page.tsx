"use client";

/* ========================================
   NYC UNBOUND — FAVORITES PAGE
   Personal Destination Collection
   Route: /favorites
======================================== */

// Import Next.js utilities for navigation and image optimization.
import Link from "next/link";
import Image from "next/image";

// Import the custom hook for managing persistent favorites.
import useFavorites from "../../hooks/useFavorites";

// Import component-scoped styles using CSS Modules.
import styles from "./favorites.module.css";

/* ========================================
   FAVORITES PAGE COMPONENT
======================================== */

/**
 * Displays the user's personal collection of saved attractions.
 *
 * Integrates the useFavorites custom hook to manage saved
 * destinations, remove individual attractions, and clear
 * the entire collection.
 *
 * Uses a Client Component to support interactive state,
 * event handlers, and browser-based storage.
 */
export default function FavoritesPage() {

  /* ========================================
     CUSTOM HOOK & STATE MANAGEMENT
  ======================================== */

  // Destructure collection state, derived totals,
  // loading status, and collection management functions.
  const {
    favorites,
    isLoaded,
    totalFavorites,
    removeFavorite,
    clearFavorites,
  } = useFavorites();

  /* ========================================
     COLLECTION EVENT HANDLERS
  ======================================== */

  /**
   * Requests confirmation before clearing the collection.
   * Prevents accidental removal of all saved attractions.
   */
  function handleClearFavorites() {

    // Display a native browser confirmation dialog.
    const confirmed = window.confirm(
      "Are you sure you want to clear your entire collection?"
    );

    // Clear the collection only when the user confirms.
    if (confirmed) {
      clearFavorites();
    }
  }

  return (
    <main className={styles.page}>

      {/* ========================================
          FAVORITES HERO SECTION
      ======================================== */}

      <section className={styles.hero}>
        <div className="container">

          {/* Introduce the personalized collection experience. */}

          <span className={styles.eyebrow}>
            <i className="bi bi-heart" />
            {" "}KEEP THE EXTRAORDINARY CLOSE
          </span>

          <h1>
            My NYC <span>Collection.</span>
          </h1>

          <div className={styles.goldLine} />

          <p>
            Your favorite places. Your unforgettable moments.
            Curate your own collection of extraordinary
            New York City experiences.
          </p>
        </div>
      </section>

      {/* ========================================
          SAVED ATTRACTIONS COLLECTION
      ======================================== */}

      <section className={styles.collectionSection}>
        <div className="container">

          {/* Collection heading and management controls. */}

          <div className={styles.collectionHeader}>
            <div>
              <span className={styles.sectionLabel}>
                YOUR PERSONAL COLLECTION
              </span>

              <h2>Saved Attractions</h2>

              {/*
                Display the current number of saved destinations.
                Conditional text handles singular and plural labels.
                aria-live announces updates to assistive technologies.
              */}

              <p aria-live="polite">
                {totalFavorites} saved{" "}
                {totalFavorites === 1
                  ? "destination"
                  : "destinations"}
              </p>
            </div>

            {/* Show the clear button only when favorites exist. */}

            {totalFavorites > 0 && (
              <button
                type="button"
                className={styles.clearButton}
                onClick={handleClearFavorites}
              >
                <i className="bi bi-trash3" />
                Clear Collection
              </button>
            )}
          </div>

          {/* ========================================
              CONDITIONAL COLLECTION RENDERING
          ======================================== */}

          {/*
            Render one of three collection states:
            1. Loading saved favorites.
            2. Empty collection.
            3. Populated favorites collection.
          */}

          {!isLoaded ? (

            /* ========================================
               LOADING STATE
            ======================================== */

            <div className={styles.emptyState}>
              <p>Loading your collection...</p>
            </div>

          ) : favorites.length === 0 ? (

            /* ========================================
               EMPTY COLLECTION STATE
            ======================================== */

            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>
                <i className="bi bi-heart" />
              </div>

              <span className={styles.sectionLabel}>
                EVERY ADVENTURE STARTS SOMEWHERE
              </span>

              <h2>Your Story Awaits.</h2>

              <div className={styles.goldLine} />

              <p>
                You haven&apos;t saved any attractions yet.
                Explore the city, discover places you love,
                and create a collection that is uniquely yours.
              </p>

              {/* Encourage visitors to discover and save attractions. */}

              <Link
                href="/attractions"
                className={styles.primaryButton}
              >
                <i className="bi bi-compass" />
                Discover Attractions
                <i className="bi bi-arrow-right" />
              </Link>
            </div>

          ) : (

            /* ========================================
               POPULATED FAVORITES GRID
            ======================================== */

            <div className={styles.favoritesGrid}>

              {/*
                Dynamically render a card for each saved attraction.
                Unique identifiers allow React to track list items.
              */}

              {favorites.map((attraction) => (
                <article
                  key={attraction.id}
                  className={styles.favoriteCard}
                >

                  {/* ========================================
                      ATTRACTION IMAGE & SAVED STATUS
                  ======================================== */}

                  <div className={styles.imageWrapper}>

                    {/*
                      Next.js Image provides image optimization.
                      The fill property adapts the image to its container.
                      Responsive sizes describe the expected image width
                      across different viewport sizes.
                    */}

                    <Image
                      src={attraction.image}
                      alt={attraction.name}
                      fill
                      sizes="(max-width: 576px) 100vw,
                             (max-width: 991px) 50vw,
                             33vw"
                      className={styles.image}
                    />

                    {/* Visually identify the attraction as saved. */}

                    <span className={styles.savedBadge}>
                      <i className="bi bi-heart-fill" />
                      Saved
                    </span>

                    {/*
                      Remove the selected attraction using its ID.
                      The dynamic aria-label identifies the destination
                      for users of assistive technologies.
                    */}

                    <button
                      type="button"
                      className={styles.heartButton}
                      aria-label={`Remove ${attraction.name} from favorites`}
                      onClick={() =>
                        removeFavorite(attraction.id)
                      }
                    >
                      <i className="bi bi-heart-fill" />
                    </button>
                  </div>

                  {/* ========================================
                      ATTRACTION INFORMATION
                  ======================================== */}

                  <div className={styles.cardContent}>

                    {/* Display the attraction's borough. */}

                    <span className={styles.location}>
                      <i className="bi bi-geo-alt" />
                      {attraction.borough}
                    </span>

                    {/* Display the saved attraction details. */}

                    <h3>{attraction.name}</h3>

                    <p>{attraction.description}</p>

                    {/* Alternative control for removing a favorite. */}

                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() =>
                        removeFavorite(attraction.id)
                      }
                    >
                      <i className="bi bi-trash3" />
                      Remove from Favorites
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* ========================================
              COLLECTION NAVIGATION ACTIONS
          ======================================== */}

          {/*
            Display additional navigation options only when
            the user has at least one saved attraction.
          */}

          {favorites.length > 0 && (
            <div className={styles.bottomActions}>

              {/* Return to the attractions exploration page. */}

              <Link
                href="/attractions"
                className={styles.primaryButton}
              >
                <i className="bi bi-compass" />
                Continue Exploring
              </Link>

              {/* Navigate to the travel planning page. */}

              <Link
                href="/plan"
                className={styles.secondaryButton}
              >
                <i className="bi bi-calendar-check" />
                Plan Your Visit
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}