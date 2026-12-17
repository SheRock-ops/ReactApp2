/* ========================================
   NYC UNBOUND — CITY STATISTICS
   Displays key facts about New York City
======================================== */

import styles from "./CityStats.module.css";

// Define the structure of each city statistic.
interface CityStat {
  id: number;
  icon: string;
  value: string;
  label: string;
}

// Store city statistics in a typed array.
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

// Render the reusable city statistics section.
export default function CityStats() {
  return (
    <section className={styles.statsSection}>
      <div className="container">

        {/* Section introduction */}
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

        {/* Dynamically render each statistic */}
        <div className={styles.statsGrid}>
          {cityStats.map((stat) => (
            <article
              key={stat.id}
              className={styles.statCard}
            >
              <i
                className={`bi ${stat.icon} ${styles.statIcon}`}
                aria-hidden="true"
              ></i>

              <h3>{stat.value}</h3>

              <p>{stat.label}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}