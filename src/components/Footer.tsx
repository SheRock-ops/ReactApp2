/* ========================================
   NYC UNBOUND — PREMIUM FOOTER
   Brand Identity, Navigation & Social Links
======================================== */

// Next.js Link supports internal client-side navigation.
import Link from "next/link";

// Import the reusable application logo component.
import Logo from "./Logo";

/* ========================================
   QUICK NAVIGATION CONFIGURATION
======================================== */

// Centralized navigation links for consistent
// access to the application's main pages.
const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Attractions", href: "/attractions" },
  { name: "Boroughs", href: "/boroughs" },
  { name: "Plan Your Visit", href: "/plan" },
  { name: "Favorites", href: "/favorites" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

/* ========================================
   NEW YORK CITY BOROUGHS
======================================== */

// Collection of the five boroughs displayed
// in the destination exploration section.
const boroughs = [
  "Manhattan",
  "Brooklyn",
  "Queens",
  "The Bronx",
  "Staten Island",
];

/* ========================================
   SOCIAL MEDIA CONFIGURATION
======================================== */

// External tourism resources with corresponding
// Bootstrap Icons and destination URLs.
const socialLinks = [
  {
    name: "Instagram",
    icon: "bi-instagram",
    href: "https://www.instagram.com/nyctourism/",
  },
  {
    name: "Facebook",
    icon: "bi-facebook",
    href: "https://www.facebook.com/nyctourism/",
  },
  {
    name: "YouTube",
    icon: "bi-youtube",
    href: "https://www.youtube.com/@nyctourism",
  },
];

/* ========================================
   REUSABLE FOOTER COMPONENT
======================================== */

/**
 * Displays the application's global footer.
 * Provides consistent branding, internal navigation,
 * external tourism resources, and travel planning links.
 *
 * Configuration arrays are used to dynamically render
 * navigation items and reduce repetitive JSX.
 */
export function Footer() {
  return (
    <footer className="custom-footer">
      <div className="container">

        {/* ========================================
            MAIN FOOTER GRID
        ======================================== */}

        <div className="footer-grid">

          {/* ========================================
              BRAND IDENTITY & INTRODUCTION
          ======================================== */}

          <div className="footer-brand">

            {/* Reuse the logo and link it to the homepage. */}

            <Link href="/" className="brand-link">
              <Logo />
            </Link>

            <p className="footer-description">
              One city. Five boroughs. Infinite stories.
              Discover iconic landmarks, hidden gems,
              unforgettable experiences, and the extraordinary
              energy of New York City.
            </p>

            {/* ========================================
                SOCIAL MEDIA NAVIGATION
            ======================================== */}

            {/*
              Dynamically render external social media links.
              Open destinations in a separate browser tab.
              The rel attributes improve external link security,
              while aria-label provides accessible link names.
            */}

            <div className="footer-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <i className={`bi ${social.icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* ========================================
              QUICK NAVIGATION LINKS
          ======================================== */}

          <div className="footer-column">
            <h3>Quick Links</h3>

            {/* Generate internal links from the configuration array. */}

            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* ========================================
              BOROUGH EXPLORATION
          ======================================== */}

          <div className="footer-column">
            <h3>Explore NYC</h3>

            {/* 
              Display all five boroughs dynamically.
              Each link directs visitors to the boroughs overview.
            */}

            {boroughs.map((borough) => (
              <Link key={borough} href="/boroughs">
                {borough}
              </Link>
            ))}
          </div>

          {/* ========================================
              TRAVEL PLANNING & CONTACT
          ======================================== */}

          <div className="footer-column">
            <h3>Your Next Adventure</h3>

            <p>
              The city that never sleeps is waiting for you.
              Make every New York moment count.
            </p>

            {/* Direct visitors to the travel planning page. */}

            <Link href="/plan" className="footer-cta">
              <i className="bi bi-airplane me-2"></i>
              Start Planning
            </Link>

            {/* Display the application's destination location. */}

            <p className="footer-location">
              <i className="bi bi-geo-alt me-2"></i>
              New York City, USA
            </p>

            {/* Provide convenient access to the contact page. */}

            <Link href="/contact">
              <i className="bi bi-envelope me-2"></i>
              Get in Touch
            </Link>
          </div>

        </div>

        {/* ========================================
            COPYRIGHT & OWNERSHIP
        ======================================== */}

        <div className="footer-bottom">
          <p>
            &copy; 2026 NYC UNBOUND. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}