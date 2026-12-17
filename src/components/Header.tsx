"use client";

/* ========================================
   NYC UNBOUND — NAVIGATION HEADER
======================================== */

import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "Attractions", href: "/attractions" },
  { name: "Boroughs", href: "/boroughs" },
  { name: "Plan Your Visit", href: "/plan" },
  { name: "Favorites", href: "/favorites" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <Navbar
      expand="lg"
      variant="dark"
      className="nyc-header"
      collapseOnSelect
    >
      <Container>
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

        <Navbar.Toggle aria-controls="nyc-navigation" />

        <Navbar.Collapse id="nyc-navigation">
          <Nav className="ms-auto align-items-lg-center">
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