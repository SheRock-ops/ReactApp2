/* ========================================
   NYC UNBOUND — PREMIUM FOOTER
======================================== */

import Link from "next/link";
import Logo from "./Logo";

// Define the application navigation links.
const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Attractions", href: "/attractions" },
  { name: "Boroughs", href: "/boroughs" },
  { name: "Plan Your Visit", href: "/plan" },
  { name: "Favorites", href: "/favorites" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

// Define the five boroughs of New York City.
const boroughs = [
  "Manhattan",
  "Brooklyn",
  "Queens",
  "The Bronx",
  "Staten Island",
];

// Define external social media resources.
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

// Export the reusable Footer component.
export function Footer() {
  return (
    <footer className="custom-footer">
      <div className="container">

        {/* Main footer content */}
        <div className="footer-grid">

          {/* Brand identity and introduction */}
          <div className="footer-brand">
            <Link href="/" className="brand-link">
              <Logo />
            </Link>

            <p className="footer-description">
              One city. Five boroughs. Infinite stories.
              Discover iconic landmarks, hidden gems,
              unforgettable experiences, and the extraordinary
              energy of New York City.
            </p>

            {/* Social media navigation */}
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

          {/* Quick navigation links */}
          <div className="footer-column">
            <h3>Quick Links</h3>

            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* Borough exploration links */}
          <div className="footer-column">
            <h3>Explore NYC</h3>

            {boroughs.map((borough) => (
              <Link key={borough} href="/boroughs">
                {borough}
              </Link>
            ))}
          </div>

          {/* Travel planning call to action */}
          <div className="footer-column">
            <h3>Your Next Adventure</h3>

            <p>
              The city that never sleeps is waiting for you.
              Make every New York moment count.
            </p>

            <Link href="/plan" className="footer-cta">
              <i className="bi bi-airplane me-2"></i>
              Start Planning
            </Link>

            <p className="footer-location">
              <i className="bi bi-geo-alt me-2"></i>
              New York City, USA
            </p>

            <Link href="/contact">
              <i className="bi bi-envelope me-2"></i>
              Get in Touch
            </Link>
          </div>

        </div>

        {/* Copyright information */}
        <div className="footer-bottom">
          <p>
            &copy; 2026 NYC UNBOUND. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}