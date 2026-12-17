"use client";

/* ========================================
   NYC UNBOUND — BREADCRUMB NAVIGATION
======================================== */

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Breadcrumbs.module.css";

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

export default function Breadcrumbs() {
  const pathname = usePathname();

  if (!pathname || pathname === "/") {
    return null;
  }

  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav
      className={styles.breadcrumbs}
      aria-label="Breadcrumb"
    >
      <div className="container">
        <ol className={styles.list}>
          <li className={styles.item}>
            <Link href="/" className={styles.link}>
              <i
                className="bi bi-house-door-fill"
                aria-hidden="true"
              />
              <span>Home</span>
            </Link>
          </li>

          {segments.map((segment, index) => {
            const href =
              "/" + segments.slice(0, index + 1).join("/");

            const isLast = index === segments.length - 1;

            const label =
              routeLabels[segment] ||
              segment
                .replace(/-/g, " ")
                .replace(/\b\w/g, (letter) =>
                  letter.toUpperCase()
                );

            return (
              <li key={href} className={styles.item}>
                <i
                  className={`bi bi-chevron-right ${styles.separator}`}
                  aria-hidden="true"
                />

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