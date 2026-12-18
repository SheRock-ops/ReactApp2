/* ========================================
   NYC UNBOUND — ABOUT US
   The Story Behind the Experience
   Route: /about
======================================== */

// Import the Next.js Metadata type for SEO configuration.
import type { Metadata } from "next";

// Import Next.js Link for client-side navigation.
import Link from "next/link";

// Import page-specific styles using CSS Modules.
import styles from "./about.module.css";

/* ========================================
   PAGE METADATA & SEO
======================================== */

// Define the page title and description for browser
// tabs and search engine discoverability.
export const metadata: Metadata = {
  title: "About Us | NYC UNBOUND",
  description:
    "Discover the story, mission, and inspiration behind NYC UNBOUND.",
};

/* ========================================
   APPLICATION CORE VALUES
======================================== */

// Store the application's guiding principles in a
// centralized array for dynamic card rendering.
const values = [
  {
    icon: "bi-compass",
    title: "Explore Without Limits",
    description:
      "Go beyond the ordinary and discover iconic landmarks, hidden gems, and extraordinary experiences.",
  },
  {
    icon: "bi-globe-americas",
    title: "Celebrate Diversity",
    description:
      "Embrace the cultures, communities, and unique identities that make New York City extraordinary.",
  },
  {
    icon: "bi-heart",
    title: "Create Lasting Memories",
    description:
      "Transform every visit into a meaningful journey filled with unforgettable moments.",
  },
];

/* ========================================
   APPLICATION TECHNOLOGY STACK
======================================== */

// Define the technologies used throughout NYC UNBOUND.
// Each object contains a Bootstrap Icon and technology name.
//
// Keeping this information separate from the JSX makes
// the technology collection easier to maintain and extend.
const technologies = [
  { icon: "bi-code-slash", name: "Next.js" },
  { icon: "bi-braces", name: "React" },
  { icon: "bi-filetype-tsx", name: "TypeScript" },
  { icon: "bi-bootstrap", name: "Bootstrap" },
  { icon: "bi-palette", name: "CSS Modules" },
  { icon: "bi-database", name: "Local Storage" },
];

/* ========================================
   ABOUT PAGE COMPONENT
======================================== */

/**
 * Presents the story, mission, vision, core values,
 * technology stack, and developer behind NYC UNBOUND.
 *
 * Uses data-driven rendering, semantic HTML, reusable
 * card layouts, internal navigation, and external links.
 *
 * This page does not require client-side state or
 * event handlers and can render as a Server Component.
 */
export default function AboutPage() {
  return (
    <main className={styles.aboutPage}>

      {/* ========================================
          ABOUT HERO SECTION
      ======================================== */}

      {/* Introduce the inspiration behind NYC UNBOUND. */}

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            <i className="bi bi-stars" />
            The Story Behind the Experience
          </span>

          <h1>
            More Than a City.
            <span>An Extraordinary Journey.</span>
          </h1>

          <div className={styles.divider} />

          <p>
            One city. Five boroughs. Infinite stories.
            Discover the spirit, culture, and extraordinary
            energy that make New York City unlike anywhere
            else in the world.
          </p>

          {/*
            Use an anchor link to navigate directly to
            the story section within the current page.
          */}

          <a href="#our-story" className={styles.heroButton}>
            Discover Our Story
            <i className="bi bi-arrow-down" />
          </a>
        </div>
      </section>

      {/* ========================================
          APPLICATION STORY SECTION
      ======================================== */}

      {/*
        The section ID provides the destination for
        the hero section's internal anchor link.
      */}

      <section id="our-story" className={styles.story}>
        <div className="container">
          <div className={styles.storyGrid}>

            {/* Display the visual storytelling panel. */}

            <div className={styles.storyImage}>
              <div className={styles.imageCaption}>
                <i className="bi bi-geo-alt" />
                New York City, United States
              </div>
            </div>

            {/* Present the application's background and inspiration. */}

            <div className={styles.storyContent}>
              <span className={styles.eyebrow}>
                Our Story
              </span>

              <h2>
                Inspired by a City
                <span>Without Limits.</span>
              </h2>

              <div className={styles.leftDivider} />

              <p>
                NYC UNBOUND was created to capture the
                extraordinary character of New York City —
                a destination where ambition, creativity,
                diversity, and possibility come together.
              </p>

              <p>
                From the towering skyline of Manhattan to
                the creative streets of Brooklyn and the
                cultural richness of its five boroughs,
                every corner of New York tells a story
                waiting to be discovered.
              </p>

              <p>
                Our platform brings these experiences
                together through a modern, interactive,
                and thoughtfully designed digital journey.
              </p>

              {/* Display the application's signature brand statement. */}

              <div className={styles.signature}>
                Beyond the Skyline.
                <br />
                Discover the Extraordinary.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          MISSION & VISION SECTION
      ======================================== */}

      <section className={styles.purpose}>
        <div className="container">

          {/* Introduce the application's purpose. */}

          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>
              What Drives Us
            </span>

            <h2>Purpose Beyond Exploration.</h2>

            <div className={styles.divider} />

            <p>
              Connecting people with the extraordinary
              experiences that make every journey unique.
            </p>
          </div>

          {/* Present the mission and vision in a shared card layout. */}

          <div className={styles.purposeGrid}>

            {/* Mission statement card. */}

            <article className={styles.purposeCard}>
              <div className={styles.iconCircle}>
                <i className="bi bi-compass" />
              </div>

              <h3>Our Mission</h3>

              <p>
                To make exploring New York City inspiring,
                accessible, and effortless through an
                engaging digital experience that connects
                visitors with remarkable destinations.
              </p>
            </article>

            {/* Vision statement card. */}

            <article className={styles.purposeCard}>
              <div className={styles.iconCircle}>
                <i className="bi bi-eye" />
              </div>

              <h3>Our Vision</h3>

              <p>
                To create a modern travel discovery platform
                that celebrates curiosity, cultural diversity,
                meaningful exploration, and the limitless
                possibilities of urban adventure.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ========================================
          CORE VALUES SECTION
      ======================================== */}

      <section className={styles.values}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>
              What We Believe
            </span>

            <h2>Every Journey Matters.</h2>

            <div className={styles.divider} />

            <p>
              Three principles that define the NYC UNBOUND
              experience.
            </p>
          </div>

          {/*
            Dynamically generate value cards using Array.map().
            Each unique title acts as a stable React list key.
          */}

          <div className={styles.valuesGrid}>
            {values.map((value) => (
              <article
                key={value.title}
                className={styles.valueCard}
              >

                {/* Assign the appropriate icon dynamically. */}

                <div className={styles.iconCircle}>
                  <i className={`bi ${value.icon}`} />
                </div>

                {/* Display the principle and its description. */}

                <h3>{value.title}</h3>

                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          TECHNOLOGY STACK SECTION
      ======================================== */}

      <section className={styles.technology}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>
              Innovation Meets Exploration
            </span>

            <h2>Built for the Modern Explorer.</h2>

            <div className={styles.divider} />

            <p>
              Combining modern web technologies with
              thoughtful design to create a responsive
              and interactive experience.
            </p>
          </div>

          {/*
            Render the application's technology stack
            dynamically from the centralized data array.
            Technology names serve as unique React keys.
          */}

          <div className={styles.techGrid}>
            {technologies.map((technology) => (
              <article
                key={technology.name}
                className={styles.techCard}
              >

                {/* Combine the Bootstrap base class with its icon name. */}

                <i className={`bi ${technology.icon}`} />

                <h3>{technology.name}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          DEVELOPER PORTFOLIO SECTION
      ======================================== */}

      {/* Introduce the developer and project inspiration. */}

      <section className={styles.developer}>
        <div className="container">
          <div className={styles.developerCard}>

            {/* Display a personalized initials-based avatar. */}

            <div className={styles.developerAvatar}>
              SD
            </div>

            <span className={styles.eyebrow}>
              Behind the Experience
            </span>

            <h2>Meet the Developer.</h2>

            <div className={styles.divider} />

            {/* Display developer identity and professional role. */}

            <h3>Sheila Mae Dalisay-Duremdes</h3>

            <span className={styles.developerRole}>
              Web Developer | Creative Explorer
            </span>

            <p>
              NYC UNBOUND reflects my passion for technology,
              creativity, continuous learning, and meaningful
              digital experiences.
            </p>

            <p>
              This project brings together modern web
              development, responsive design, reusable
              components, interactive functionality, and
              a distinctive visual identity.
            </p>

            <p>
              Every line of code represents another step
              in my journey of transforming ideas into
              engaging digital experiences.
            </p>

            {/*
              Open the developer's GitHub profile in a new tab.
              The noopener attribute prevents the external page
              from accessing the original window through window.opener.
              The noreferrer attribute suppresses referrer information.
            */}

            <a
              href="https://github.com/SheRock-ops"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.githubButton}
            >
              <i className="bi bi-github" />
              Explore My GitHub
              <i className="bi bi-arrow-up-right" />
            </a>
          </div>
        </div>
      </section>

      {/* ========================================
          EXPLORATION CALL TO ACTION
      ======================================== */}

      {/* Encourage visitors to explore and plan their adventure. */}

      <section className={styles.cta}>
        <div className="container">
          <i className={`bi bi-airplane ${styles.ctaIcon}`} />

          <span className={styles.eyebrow}>
            The City Is Calling
          </span>

          <h2>Your Adventure Begins Here.</h2>

          <div className={styles.divider} />

          <p>
            Extraordinary experiences. Unforgettable
            destinations. Infinite possibilities.
            Your New York story starts now.
          </p>

          {/* Provide navigation to the application's main features. */}

          <div className={styles.ctaActions}>

            {/* Navigate to the attractions collection. */}

            <Link
              href="/attractions"
              className={styles.primaryButton}
            >
              Explore Attractions
              <i className="bi bi-arrow-right" />
            </Link>

            {/* Navigate to the interactive itinerary planner. */}

            <Link
              href="/plan"
              className={styles.secondaryButton}
            >
              <i className="bi bi-calendar-check" />
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}