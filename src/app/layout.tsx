/* ========================================
   NYC UNBOUND — ROOT APPLICATION LAYOUT
   The Ultimate City Experience
======================================== */

// Import the Next.js Metadata type for SEO configuration.
import type { Metadata } from "next";

// Import optimized Google Fonts using the Next.js Font API.
import { DM_Sans, Playfair_Display } from "next/font/google";

/* ========================================
   GLOBAL STYLES & EXTERNAL LIBRARIES
======================================== */

// Import Bootstrap for responsive layouts and UI styling.
import "bootstrap/dist/css/bootstrap.min.css";

// Import Bootstrap Icons for application-wide iconography.
import "bootstrap-icons/font/bootstrap-icons.css";

// Import custom global styles and application theme.
import "./globals.css";

/* ========================================
   SHARED APPLICATION COMPONENTS
======================================== */

// Import reusable components shared across all application pages.
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";

/* ========================================
   APPLICATION TYPOGRAPHY
======================================== */

// Configure DM Sans as the application's primary font.
// The CSS variable allows the font to be used globally.
// The swap strategy displays fallback text while the font loads.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

// Configure Playfair Display for elegant headings
// and the application's premium visual identity.
const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

/* ========================================
   GLOBAL METADATA & SEO
======================================== */

// Define default application metadata using the Next.js Metadata API.
// Individual pages can provide their own metadata when required.
export const metadata: Metadata = {
  title: "NYC UNBOUND | The Ultimate City Experience",
  description:
    "Beyond the Skyline. Discover the Extraordinary. Explore iconic landmarks, vibrant neighborhoods, hidden gems, and unforgettable experiences across New York City's five boroughs.",

  // Define keywords describing the application's subject matter.
  keywords: [
    "New York City",
    "NYC Unbound",
    "NYC Attractions",
    "Travel",
    "Tourism",
    "Manhattan",
    "Brooklyn",
    "Queens",
    "The Bronx",
    "Staten Island",
  ],

  // Identify the developer responsible for the application.
  authors: [
    {
      name: "Sheila Mae Dalisay-Duremdes",
    },
  ],
};

/* ========================================
   ROOT LAYOUT COMPONENT
======================================== */

/**
 * Defines the shared structure of the NYC UNBOUND application.
 *
 * Next.js App Router uses this root layout to wrap
 * all pages within the application.
 *
 * The children property represents the content of
 * the currently active route.
 *
 * React.ReactNode supports valid React-renderable content,
 * while Readonly prevents reassignment of component props.
 *
 * Shared navigation, breadcrumbs, typography, and footer
 * provide a consistent experience across all pages.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    // Declare the document language for browsers and accessibility.
    <html lang="en">

      {/* Apply both optimized font variables globally. */}

      <body
        className={`${dmSans.variable} ${playfairDisplay.variable}`}
      >

        {/* ========================================
            GLOBAL HEADER & NAVIGATION
        ======================================== */}

        {/* Display the shared application header. */}

        <Header />

        {/* ========================================
            BREADCRUMB NAVIGATION
        ======================================== */}

        {/* Display contextual navigation for the active route. */}

        <Breadcrumbs />

        {/* ========================================
            DYNAMIC PAGE CONTENT
        ======================================== */}

        {/* Render the content of the currently selected route. */}

        {children}

        {/* ========================================
            GLOBAL APPLICATION FOOTER
        ======================================== */}

        {/* Display the shared footer across application pages. */}

        <Footer />

      </body>
    </html>
  );
}