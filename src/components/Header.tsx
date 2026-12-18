"use client";

/* ========================================
   NYC UNBOUND — NAVIGATION HEADER
   Responsive Navigation & Brand Identity
======================================== */

// Next.js utilities for internal navigation and route detection.
import Link from "next/link";
import { usePathname } from "next/navigation";

// React Bootstrap components for responsive navigation.
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";

/* ========================================
   NAVIGATION CONFIGURATION
======================================== */

// Centralized navigation links for consistent and
// maintainable application navigation.
const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "Attractions", href: "/attractions" },
  { name: "Boroughs", href: "/boroughs" },
  { name: "Plan Your Visit", href: "/plan" },
  { name: "Favorites", href: "/favorites" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

/* ========================================
   REUSABLE HEADER COMPONENT
======================================== */

/**
 * Displays the application branding and responsive navigation.
 * Uses the current pathname to highlight the active page
 * and provide accessible navigation indicators.
 */
export function Header() {

  // Retrieve the current URL pathname from Next.js.
  const pathname = usePathname();

  return (

    /* Responsive navbar collapses below the large breakpoint. */

    <Navbar
      expand="lg"
      variant="dark"
      className="nyc-header"
      collapseOnSelect
    >
      <Container>

        {/* ========================================
            BRAND IDENTITY
        ======================================== */}

        {/* The application brand links back to the homepage. */}

        <Navbar.Brand
          as={Link}
          href="/"
          className="nyc-brand"
        >
          <i className="bi bi-buildings brand-icon"></i>

          <div className="brand-text">
            <span className="brand-title">
              NYC UNBOUND
            </span>

            <span className="brand-tagline">
              THE ULTIMATE CITY EXPERIENCE
            </span>
          </div>
        </Navbar.Brand>

        {/* ========================================
            RESPONSIVE MOBILE NAVIGATION
        ======================================== */}

        {/* Toggle the collapsible navigation on smaller screens. */}

        <Navbar.Toggle aria-controls="nyc-navigation" />

        <Navbar.Collapse id="nyc-navigation">
          <Nav className="ms-auto align-items-lg-center">

            {/* ========================================
                DYNAMIC NAVIGATION LINKS
            ======================================== */}

            {/*
              Generate navigation links from the configuration array.
              Compare each destination with the current pathname
              to highlight the active page.

              The aria-current attribute identifies the current
              page for users of assistive technologies.
            */}

            {navigationLinks.map((link) => (
              <Nav.Link
                key={link.href}
                as={Link}
                href={link.href}
                active={pathname === link.href}
                className="nyc-nav-link"
                aria-current={
                  pathname === link.href
                    ? "page"
                    : undefined
                }
              >
                {link.name}
              </Nav.Link>
            ))}

            {/* ========================================
                PRIMARY CALL TO ACTION
            ======================================== */}

            {/* Direct visitors to the attractions collection. */}

            <Link
              href="/attractions"
              className="nav-explore-btn"
            >
              <i className="bi bi-airplane"></i>
              Let&apos;s Explore
            </Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}