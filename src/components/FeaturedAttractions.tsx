"use client";

/* ========================================
   NYC UNBOUND — FEATURED ATTRACTIONS
   Dynamic Navigation & Personal Favorites
======================================== */

import Image from "next/image";
import Link from "next/link";

import useFavorites from "../hooks/useFavorites";
import { attractions } from "../data/attractions";

import styles from "./FeaturedAttractions.module.css";

/* ========================================
   FEATURED ATTRACTIONS COMPONENT
======================================== */

export default function FeaturedAttractions() {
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

        {/* Section introduction */}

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

        {/* Attraction cards */}

        <div className={styles.attractionsGrid}>
          {attractions.map((attraction) => {
            const saved = isFavorite(attraction.id);

            return (
              <article
                key={attraction.id}
                className={styles.card}
              >

                {/* Attraction image */}

                <div className={styles.imageWrapper}>
                  <Image
                    src={attraction.image}
                    alt={attraction.name}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 992px) 50vw, 33vw"
                    className={styles.image}
                  />

                  <span className={styles.category}>
                    {attraction.category}
                  </span>

                  {/* Favorites button */}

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

                {/* Attraction information */}

                <div className={styles.cardContent}>
                  <div className={styles.location}>
                    <i
                      className="bi bi-geo-alt-fill"
                      aria-hidden="true"
                    />

                    {attraction.location}
                  </div>

                  <h3>{attraction.name}</h3>

                  <p>{attraction.description}</p>

                  {/* Dynamic attraction details link */}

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

        {/* View all attractions */}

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