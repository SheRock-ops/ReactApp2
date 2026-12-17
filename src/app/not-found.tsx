import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.overlay} />

      <div className={styles.content}>
        <div className={styles.icon}>
          <i className="bi bi-compass" aria-hidden="true" />
        </div>

        <span className={styles.eyebrow}>
          A LITTLE OFF THE GRID
        </span>

        <div className={styles.errorCode}>404</div>

        <h1>
          Lost in the <span>City?</span>
        </h1>

        <div className={styles.divider} />

        <p className={styles.description}>
          Even in the city that never sleeps, some streets
          lead nowhere. The page you are looking for may
          have moved or no longer exists.
        </p>

        <p className={styles.subtitle}>
          Your next extraordinary adventure is just
          around the corner.
        </p>

        <div className={styles.actions}>
          <Link href="/" className={styles.primaryButton}>
            <i className="bi bi-house-door" />
            Back to Home
          </Link>

          <Link
            href="/attractions"
            className={styles.secondaryButton}
          >
            <i className="bi bi-compass" />
            Explore Attractions
          </Link>
        </div>

        <div className={styles.signature}>
          <i className="bi bi-buildings" />

          <span>
            One City. Five Boroughs. Infinite Stories.
          </span>
        </div>
      </div>
    </main>
  );
}