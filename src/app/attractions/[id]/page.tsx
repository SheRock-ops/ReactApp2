/* ========================================
   NYC UNBOUND — ATTRACTION DETAILS
   Dynamic Routes & Suspense Integration
======================================== */

import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  attractions,
  getAttractionBySlug,
} from "../../../data/attractions";

import styles from "./attraction.module.css";

/* ========================================
   PAGE PROPERTIES
======================================== */

interface AttractionPageProps {
  params: Promise<{
    id: string;
  }>;
}

/* ========================================
   STATIC ROUTE GENERATION
======================================== */

export function generateStaticParams() {
  return attractions.map((attraction) => ({
    id: attraction.slug,
  }));
}

/* ========================================
   DYNAMIC SEO METADATA
======================================== */

export async function generateMetadata({
  params,
}: AttractionPageProps): Promise<Metadata> {
  const { id } = await params;

  const attraction = getAttractionBySlug(id);

  if (!attraction) {
    return {
      title: "Attraction Not Found | NYC UNBOUND",
    };
  }

  return {
    title: `${attraction.name} | NYC UNBOUND`,
    description: attraction.description,

    openGraph: {
      title: `${attraction.name} | NYC UNBOUND`,
      description: attraction.description,
    },
  };
}

/* ========================================
   LOADING EXPERIENCE
======================================== */

function AttractionLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: "65vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0D1428",
        color: "#D4AF37",
        padding: "60px 20px",
        textAlign: "center",
      }}
    >
      <div
        className="spinner-border"
        style={{
          width: "3.5rem",
          height: "3.5rem",
          color: "#D4AF37",
        }}
        aria-hidden="true"
      />

      <p
        style={{
          marginTop: "30px",
          fontSize: "12px",
          fontWeight: 700,
          letterSpacing: "4px",
          textTransform: "uppercase",
        }}
      >
        NYC UNBOUND
      </p>

      <h2
        style={{
          color: "#FFFFFF",
          fontSize: "2rem",
          marginBottom: "15px",
        }}
      >
        Discovering the Extraordinary.
      </h2>

      <p
        style={{
          color: "#C3CCDB",
          fontSize: "15px",
        }}
      >
        Your next New York adventure awaits.
      </p>
    </div>
  );
}

/* ========================================
   DYNAMIC ATTRACTION CONTENT
======================================== */

async function AttractionDetailsContent({
  params,
}: AttractionPageProps) {
  const { id } = await params;

  const attraction = getAttractionBySlug(id);

  if (!attraction) {
    notFound();
  }

  return (
    <main className={styles.page}>

      {/* ==================================
          ATTRACTION HERO
      ================================== */}

      <section className={styles.hero}>
        <Image
          src={attraction.image}
          alt={attraction.name}
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />

        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            NYC UNBOUND — Extraordinary Experiences
          </span>

          <span className={styles.category}>
            {attraction.category}
          </span>

          <h1>{attraction.name}</h1>

          <div className={styles.goldDivider} />

          <p>
            <i
              className="bi bi-geo-alt-fill"
              aria-hidden="true"
            />

            {attraction.location}
          </p>
        </div>
      </section>

      {/* ==================================
          ATTRACTION INFORMATION
      ================================== */}

      <section className={styles.contentSection}>
        <div className="container">
          <div className={styles.contentGrid}>

            {/* Main attraction content */}

            <article className={styles.mainContent}>
              <span className={styles.sectionLabel}>
                Discover the Extraordinary
              </span>

              <h2>
                Experience the <span>Icon.</span>
              </h2>

              <div className={styles.goldDivider} />

              <p className={styles.description}>
                {attraction.longDescription}
              </p>

              <h3>Must-See Highlights</h3>

              <div className={styles.highlights}>
                {attraction.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className={styles.highlight}
                  >
                    <i
                      className="bi bi-check-circle-fill"
                      aria-hidden="true"
                    />

                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </article>

            {/* ==================================
                DESTINATION OVERVIEW
            ================================== */}

            <aside className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <i
                  className="bi bi-compass"
                  aria-hidden="true"
                />
              </div>

              <h3>Destination Overview</h3>

              <div className={styles.infoItem}>
                <i
                  className="bi bi-buildings"
                  aria-hidden="true"
                />

                <div>
                  <span>Borough</span>

                  <strong>
                    {attraction.borough}
                  </strong>
                </div>
              </div>

              <div className={styles.infoItem}>
                <i
                  className="bi bi-geo-alt"
                  aria-hidden="true"
                />

                <div>
                  <span>Location</span>

                  <strong>
                    {attraction.location}
                  </strong>
                </div>
              </div>

              <div className={styles.infoItem}>
                <i
                  className="bi bi-bookmark-star"
                  aria-hidden="true"
                />

                <div>
                  <span>Experience</span>

                  <strong>
                    {attraction.category}
                  </strong>
                </div>
              </div>

              <Link
                href="/plan"
                className={styles.planButton}
              >
                <i
                  className="bi bi-airplane"
                  aria-hidden="true"
                />

                Plan Your Visit
              </Link>
            </aside>
          </div>

          {/* ==================================
              BOTTOM NAVIGATION
          ================================== */}

          <div className={styles.bottomActions}>
            <Link
              href="/attractions"
              className={styles.backButton}
            >
              <i
                className="bi bi-arrow-left"
                aria-hidden="true"
              />

              Back to Attractions
            </Link>

            <Link
              href="/favorites"
              className={styles.favoritesButton}
            >
              <i
                className="bi bi-heart"
                aria-hidden="true"
              />

              My Favorites
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ========================================
   PAGE COMPONENT — SUSPENSE BOUNDARY
======================================== */

export default function AttractionDetailsPage({
  params,
}: AttractionPageProps) {
  return (
    <Suspense fallback={<AttractionLoading />}>
      <AttractionDetailsContent params={params} />
    </Suspense>
  );
}