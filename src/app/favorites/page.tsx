"use client";

import Link from "next/link";
import Image from "next/image";
import useFavorites from "../../hooks/useFavorites";
import styles from "./favorites.module.css";

export default function FavoritesPage() {
  const {
    favorites,
    isLoaded,
    totalFavorites,
    removeFavorite,
    clearFavorites,
  } = useFavorites();

  function handleClearFavorites() {
    const confirmed = window.confirm(
      "Are you sure you want to clear your entire collection?"
    );

    if (confirmed) {
      clearFavorites();
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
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

      <section className={styles.collectionSection}>
        <div className="container">
          <div className={styles.collectionHeader}>
            <div>
              <span className={styles.sectionLabel}>
                YOUR PERSONAL COLLECTION
              </span>

              <h2>Saved Attractions</h2>

              <p aria-live="polite">
                {totalFavorites} saved{" "}
                {totalFavorites === 1
                  ? "destination"
                  : "destinations"}
              </p>
            </div>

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

          {!isLoaded ? (
            <div className={styles.emptyState}>
              <p>Loading your collection...</p>
            </div>
          ) : favorites.length === 0 ? (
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
            <div className={styles.favoritesGrid}>
              {favorites.map((attraction) => (
                <article
                  key={attraction.id}
                  className={styles.favoriteCard}
                >
                  <div className={styles.imageWrapper}>
                    <Image
                      src={attraction.image}
                      alt={attraction.name}
                      fill
                      sizes="(max-width: 576px) 100vw,
                             (max-width: 991px) 50vw,
                             33vw"
                      className={styles.image}
                    />

                    <span className={styles.savedBadge}>
                      <i className="bi bi-heart-fill" />
                      Saved
                    </span>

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

                  <div className={styles.cardContent}>
                    <span className={styles.location}>
                      <i className="bi bi-geo-alt" />
                      {attraction.borough}
                    </span>

                    <h3>{attraction.name}</h3>

                    <p>{attraction.description}</p>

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

          {favorites.length > 0 && (
            <div className={styles.bottomActions}>
              <Link
                href="/attractions"
                className={styles.primaryButton}
              >
                <i className="bi bi-compass" />
                Continue Exploring
              </Link>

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