
/* ========================================
   NYC UNBOUND — CINEMATIC HERO
   Main Landing Page Introduction
   Brand Identity & Destination Discovery
======================================== */

// Next.js Link enables client-side navigation between pages.
import Link from "next/link";

// Import component-scoped styles using CSS Modules.
import styles from "./Hero.module.css";

/* ========================================
   REUSABLE HERO COMPONENT
======================================== */

/**
 * Displays the application's main landing page introduction.
 * Establishes the NYC UNBOUND brand identity and provides
 * direct navigation to attractions and travel planning.
 *
 * This component does not require client-side state or
 * event handlers and can render as a Server Component.
 */
export default function Hero() {
  return (
    <section className={styles.hero}>

      {/* ========================================
          CINEMATIC BACKGROUND OVERLAY
      ======================================== */}

      {/* Dark overlay improves contrast and text readability. */}

      <div className={styles.overlay}></div>

      {/* ========================================
          MAIN HERO CONTENT
      ======================================== */}

      <div className={styles.content}>

        {/* Introductory destination label with Bootstrap Icon. */}

        <span className={styles.eyebrow}>
          <i className="bi bi-geo-alt-fill me-2"></i>
          Welcome to the City That Never Sleeps
        </span>

        {/* Primary heading establishes the page's visual hierarchy. */}

        <h1 className={styles.title}>
          Beyond the Skyline.
          <span>Discover the Extraordinary.</span>
        </h1>

        {/* Decorative divider reinforces the gold brand identity. */}

        <div className={styles.goldLine}></div>

        {/* Introduce the application's purpose and destination experience. */}

        <p className={styles.description}>
          One city. Five boroughs. Infinite stories.
          Discover iconic landmarks, vibrant neighborhoods,
          hidden gems, and unforgettable experiences in
          the greatest city in the world.
        </p>

        {/* ========================================
            PRIMARY NAVIGATION ACTIONS
        ======================================== */}

        {/*
          Provide direct access to key application pages.
          Next.js Link supports internal client-side navigation
          without requiring a full browser page reload.
        */}

        <div className={styles.actions}>

          {/* Primary action directs visitors to the attractions collection. */}

          <Link
            href="/attractions"
            className={styles.primaryButton}
          >
            Explore Attractions
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>

          {/* Secondary action directs visitors to travel planning. */}

          <Link
            href="/plan"
            className={styles.secondaryButton}
          >
            <i className="bi bi-calendar-check me-2"></i>
            Plan Your Visit
          </Link>

        </div>

        {/* ========================================
            DESTINATION EXPERIENCE HIGHLIGHTS
        ======================================== */}

        {/* Summarize the application's key destination experiences. */}

        <div className={styles.highlights}>

          <span>
            <i className="bi bi-buildings me-2"></i>
            Five Boroughs
          </span>

          <span>
            <i className="bi bi-globe-americas me-2"></i>
            World-Class Experiences
          </span>

          <span>
            <i className="bi bi-stars me-2"></i>
            Endless Discoveries
          </span>

        </div>

      </div>
    </section>
  );
}