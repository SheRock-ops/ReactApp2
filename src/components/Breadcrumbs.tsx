"use client";

/* ========================================
   NYC UNBOUND — BREADCRUMB NAVIGATION
   Dynamic Route Detection & Navigation
======================================== */

// Next.js utilities for internal navigation and pathname detection.
import Link from "next/link";
import { usePathname } from "next/navigation";

// Import component-scoped breadcrumb styles.
import styles from "./Breadcrumbs.module.css";

/* ========================================
   ROUTE LABEL CONFIGURATION
======================================== */

// Map URL segments to user-friendly navigation labels.
// Record<string, string> ensures type-safe key-value pairs.
const routeLabels: Record<string, string> = {
  attractions: "Attractions",
  boroughs: "Boroughs",
  plan: "Plan Your Visit",
  favorites: "Favorites",
  about: "About",
  contact: "Contact Us",
  manhattan: "Manhattan",
  brooklyn: "Brooklyn",
  queens: "Queens",
  bronx: "The Bronx",
  "staten-island": "Staten Island",
};

/* ========================================
   DYNAMIC BREADCRUMB COMPONENT
======================================== */

/**
 * Generates breadcrumb navigation based on the current URL.
 * Helps visitors understand their location within the application
 * and navigate back to previous levels of the route hierarchy.
 *
 * Uses a Client Component because usePathname is a client-side hook.
 */
export default function Breadcrumbs() {

  // Retrieve the current URL pathname.
  const pathname = usePathname();

  // Hide breadcrumbs on the homepage or when no pathname is available.
  if (!pathname || pathname === "/") {
    return null;
  }

  // Split the pathname into individual route segments.
  // Remove empty values created by leading or trailing slashes.
  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav
      className={styles.breadcrumbs}
      aria-label="Breadcrumb"
    >
      <div className="container">

        {/* Ordered list represents the hierarchical navigation path. */}

        <ol className={styles.list}>

          {/* ========================================
              HOMEPAGE NAVIGATION
          ======================================== */}

          {/* Every breadcrumb trail begins with the homepage. */}

          <li className={styles.item}>
            <Link href="/" className={styles.link}>
              <i
                className="bi bi-house-door-fill"
                aria-hidden="true"
              />
              <span>Home</span>
            </Link>
          </li>

          {/* ========================================
              DYNAMIC ROUTE SEGMENTS
          ======================================== */}

          {segments.map((segment, index) => {

            // Construct the cumulative URL for the current route level.
            const href =
              "/" + segments.slice(0, index + 1).join("/");

            // Identify the final segment representing the current page.
            const isLast = index === segments.length - 1;

            // Retrieve the configured label when available.
            // Otherwise, replace hyphens and capitalize each word
            // to create a readable label for dynamic attraction slugs.
            const label =
              routeLabels[segment] ||
              segment
                .replace(/-/g, " ")
                .replace(/\b\w/g, (letter) =>
                  letter.toUpperCase()
                );

            return (
              <li key={href} className={styles.item}>

                {/* Decorative separator between navigation levels. */}

                <i
                  className={`bi bi-chevron-right ${styles.separator}`}
                  aria-hidden="true"
                />

                {/* ========================================
                    CONDITIONAL NAVIGATION RENDERING
                ======================================== */}

                {/*
                  Display the current page as non-clickable text.
                  Previous route levels remain navigable links.
                  aria-current identifies the active page for
                  users of assistive technologies.
                */}

                {isLast ? (
                  <span
                    className={styles.current}
                    aria-current="page"
                  >
                    {label}
                  </span>
                ) : (
                  <Link href={href} className={styles.link}>
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}