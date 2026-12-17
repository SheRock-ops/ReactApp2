
/* ========================================
   NYC UNBOUND — CINEMATIC HERO
   Main landing page introduction
======================================== */

import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>

      {/* Dark overlay improves text readability */}
      <div className={styles.overlay}></div>

      {/* Main hero content */}
      <div className={styles.content}>

        <span className={styles.eyebrow}>
          <i className="bi bi-geo-alt-fill me-2"></i>
          Welcome to the City That Never Sleeps
        </span>

        <h1 className={styles.title}>
          Beyond the Skyline.
          <span>Discover the Extraordinary.</span>
        </h1>

        <div className={styles.goldLine}></div>

        <p className={styles.description}>
          One city. Five boroughs. Infinite stories.
          Discover iconic landmarks, vibrant neighborhoods,
          hidden gems, and unforgettable experiences in
          the greatest city in the world.
        </p>

        {/* Navigation buttons for key application pages */}
        <div className={styles.actions}>

          <Link
            href="/attractions"
            className={styles.primaryButton}
          >
            Explore Attractions
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>

          <Link
            href="/plan"
            className={styles.secondaryButton}
          >
            <i className="bi bi-calendar-check me-2"></i>
            Plan Your Visit
          </Link>

        </div>

        {/* Destination highlights */}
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
