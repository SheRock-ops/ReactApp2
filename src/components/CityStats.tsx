/* ========================================
   NYC UNBOUND — CITY STATISTICS
   Displays Key Facts About New York City
   Type-Safe Data & Dynamic Rendering
======================================== */

// Import component-scoped styles using CSS Modules.
import styles from "./CityStats.module.css";

/* ========================================
   CITY STATISTICS MODEL
======================================== */

// Define the structure of each statistic to ensure
// consistent and type-safe data throughout the component.
interface CityStat {

  // Unique identifier used as a React list key.
  id: number;

  // Bootstrap Icon class representing the statistic.
  icon: string;

  // Formatted numerical or descriptive value.
  value: string;

  // Human-readable description of the statistic.
  label: string;
}

/* ========================================
   CITY STATISTICS DATA COLLECTION
======================================== */

// Store destination statistics in a typed array.
// Separating data from presentation improves maintainability
// and allows additional statistics to be added easily.
const cityStats: CityStat[] = [
  {
    id: 1,
    icon: "bi-buildings",
    value: "5",
    label: "Iconic Boroughs",
  },
  {
    id: 2,
    icon: "bi-people",
    value: "8M+",
    label: "Residents",
  },
  {
    id: 3,
    icon: "bi-globe-americas",
    value: "800+",
    label: "Languages Spoken",
  },
  {
    id: 4,
    icon: "bi-clock-history",
    value: "24/7",
    label: "City Energy",
  },
];

/* ========================================
   REUSABLE CITY STATISTICS COMPONENT
======================================== */

/**
 * Displays key destination statistics in a reusable grid.
 * Dynamically generates statistic cards from a typed dataset.
 *
 * This component does not require client-side state or
 * event handlers and can render as a Server Component.
 */
export default function CityStats() {
  return (
    <section className={styles.statsSection}>
      <div className="container">

        {/* ========================================
            SECTION INTRODUCTION
        ======================================== */}

        {/* Introduce the scale and diversity of New York City. */}

        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            THE CITY IN NUMBERS
          </span>

          <h2>One City. Infinite Possibilities.</h2>

          <div className={styles.divider}></div>

          <p>
            Experience the extraordinary scale, diversity,
            and energy of New York City.
          </p>
        </div>

        {/* ========================================
            DYNAMIC STATISTICS GRID
        ======================================== */}

        {/*
          Use the map method to generate a statistic card
          for each item in the centralized data collection.
          Unique React keys support efficient list reconciliation.
        */}

        <div className={styles.statsGrid}>
          {cityStats.map((stat) => (
            <article
              key={stat.id}
              className={styles.statCard}
            >

              {/* 
                Combine Bootstrap Icons with component styles.
                Hide decorative icons from assistive technologies.
              */}

              <i
                className={`bi ${stat.icon} ${styles.statIcon}`}
                aria-hidden="true"
              ></i>

              {/* Display the formatted statistic value. */}

              <h3>{stat.value}</h3>

              {/* Display the corresponding descriptive label. */}

              <p>{stat.label}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}