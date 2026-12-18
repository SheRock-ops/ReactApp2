"use client";

/* ========================================
   NYC UNBOUND — CONTACT PAGE
   Your Adventure. Our Connection.
   Route: /contact
======================================== */

// Import React state management and form event types.
import { useState } from "react";
import type { FormEvent } from "react";

// Import Next.js Link for client-side navigation.
import Link from "next/link";

// Import page-specific styles using CSS Modules.
import styles from "./contact.module.css";

/* ========================================
   INITIAL FORM STATE
======================================== */

// Define the default values for all contact form fields.
// TypeScript infers the structure and types of the form.
const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

/* ========================================
   CONTACT PAGE COMPONENT
======================================== */

/**
 * Displays contact information and an interactive inquiry form.
 *
 * Demonstrates controlled React components, immutable state
 * updates, native HTML validation, event handling, and
 * conditional rendering.
 *
 * This is a demonstration form and does not transmit
 * messages to a backend server or email service.
 */
export default function ContactPage() {

  /* ========================================
     REACT STATE MANAGEMENT
  ======================================== */

  // Store the current values of all contact form fields.
  const [form, setForm] = useState(initialForm);

  // Track whether the form has been successfully submitted.
  const [submitted, setSubmitted] = useState(false);

  /* ========================================
     FORM FIELD UPDATE HANDLER
  ======================================== */

  /**
   * Updates an individual form field.
   *
   * keyof typeof initialForm restricts the field parameter
   * to valid properties defined in the initial form object.
   *
   * The spread operator preserves existing field values
   * while updating the selected property immutably.
   */
  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    // Hide the previous confirmation when the form changes.
    setSubmitted(false);
  }

  /* ========================================
     FORM SUBMISSION HANDLER
  ======================================== */

  /**
   * Handles submission after native browser validation.
   *
   * FormEvent<HTMLFormElement> provides type safety
   * for the React form submission event.
   */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {

    // Prevent the browser's default form submission and reload.
    event.preventDefault();

    // Display the demonstration submission confirmation.
    setSubmitted(true);
  }

  return (
    <main className={styles.contactPage}>

      {/* ========================================
          CONTACT HERO SECTION
      ======================================== */}

      <section className={styles.hero}>
        <div className="container">
          <span className={styles.eyebrow}>
            <i className="bi bi-envelope" />
            Let&apos;s Connect
          </span>

          <h1>
            Your Adventure.
            <span>Our Connection.</span>
          </h1>

          <div className={styles.divider} />

          <p>
            Every extraordinary journey begins with a
            conversation. Connect with NYC UNBOUND and
            make your New York experience unforgettable.
          </p>
        </div>
      </section>

      {/* ========================================
          CONTACT INFORMATION & FORM SECTION
      ======================================== */}

      <section className={styles.contactSection}>
        <div className="container">

          {/* Organize contact information and the form in a grid. */}

          <div className={styles.contactGrid}>

            {/* ========================================
                CONTACT INFORMATION SIDEBAR
            ======================================== */}

            <aside className={styles.contactInfo}>
              <span className={styles.eyebrow}>
                Beyond the Skyline
              </span>

              <h2>Get in Touch.</h2>

              <p className={styles.intro}>
                Have questions about attractions, boroughs,
                or planning your next adventure? We&apos;d love
                to hear from you.
              </p>

              {/* Display the application's destination information. */}

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <i className="bi bi-geo-alt" />
                </div>

                <div>
                  <h3>Our City</h3>
                  <p>New York City, USA</p>
                  <p>Five boroughs. Infinite possibilities.</p>
                </div>
              </div>

              {/* General inquiry information. */}

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <i className="bi bi-envelope" />
                </div>

                <div>
                  <h3>General Inquiries</h3>
                  <p>
                    Use our contact form for questions,
                    feedback, and suggestions.
                  </p>
                </div>
              </div>

              {/* Travel planning assistance information. */}

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <i className="bi bi-compass" />
                </div>

                <div>
                  <h3>Travel Assistance</h3>
                  <p>
                    Discover attractions and plan your
                    ultimate city experience.
                  </p>
                </div>
              </div>

              {/* Digital guide availability information. */}

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <i className="bi bi-clock" />
                </div>

                <div>
                  <h3>Explore Anytime</h3>
                  <p>
                    Your digital city guide is available
                    24 hours a day.
                  </p>
                </div>
              </div>

              {/* Sidebar navigation to the travel planner. */}

              <div className={styles.infoBottom}>
                <h3>One City. Infinite Stories.</h3>

                <p>
                  Your next unforgettable New York moment
                  starts here.
                </p>

                <Link
                  href="/plan"
                  className={styles.goldButton}
                >
                  <i className="bi bi-airplane" />
                  Plan Your Visit
                  <i className="bi bi-arrow-right" />
                </Link>
              </div>
            </aside>

            {/* ========================================
                INTERACTIVE CONTACT FORM
            ======================================== */}

            <div className={styles.formCard}>
              <span className={styles.formEyebrow}>
                We&apos;d Love to Hear From You
              </span>

              <h2>Send Us a Message.</h2>

              <p className={styles.formDescription}>
                Complete the form below to prepare your
                inquiry.
              </p>

              {/*
                Connect the form submission event to the
                React submission handler.

                All form fields are controlled components,
                with their values managed through React state.
              */}

              <form
                className={styles.form}
                onSubmit={handleSubmit}
              >

                {/* ========================================
                    FULL NAME FIELD
                ======================================== */}

                {/*
                  Associate the label with its input using
                  htmlFor and id for accessibility.

                  Native validation requires a value and
                  limits the name to 100 characters.
                */}

                <div className={styles.formGroup}>
                  <label htmlFor="name">
                    Full Name *
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) =>
                      updateField("name", event.target.value)
                    }
                    required
                    maxLength={100}
                  />
                </div>

                {/* ========================================
                    EMAIL ADDRESS FIELD
                ======================================== */}

                {/*
                  The email input type enables native browser
                  email-format validation and appropriate
                  keyboards on supported mobile devices.
                */}

                <div className={styles.formGroup}>
                  <label htmlFor="email">
                    Email Address *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) =>
                      updateField("email", event.target.value)
                    }
                    required
                  />
                </div>

                {/* ========================================
                    INQUIRY CATEGORY FIELD
                ======================================== */}

                {/*
                  A controlled select element stores the
                  user's selected inquiry category.

                  The required attribute prevents submission
                  while the empty placeholder is selected.
                */}

                <div className={styles.formGroup}>
                  <label htmlFor="subject">
                    Inquiry Type *
                  </label>

                  <select
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={(event) =>
                      updateField("subject", event.target.value)
                    }
                    required
                  >
                    <option value="">
                      Select an inquiry category
                    </option>
                    <option value="General Inquiry">
                      General Inquiry
                    </option>
                    <option value="Travel Planning">
                      Travel Planning
                    </option>
                    <option value="Attractions">
                      Attractions & Experiences
                    </option>
                    <option value="Boroughs">
                      Borough Information
                    </option>
                    <option value="Feedback">
                      Website Feedback
                    </option>
                    <option value="Technical Support">
                      Technical Support
                    </option>
                    <option value="Other">
                      Other
                    </option>
                  </select>
                </div>

                {/* ========================================
                    MESSAGE FIELD
                ======================================== */}

                {/*
                  Store the user's message in React state.

                  Native validation requires a message
                  between 10 and 1000 characters.
                */}

                <div className={styles.formGroup}>
                  <label htmlFor="message">
                    Your Message *
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Tell us how we can help..."
                    value={form.message}
                    onChange={(event) =>
                      updateField("message", event.target.value)
                    }
                    required
                    minLength={10}
                    maxLength={1000}
                  />

                  {/*
                    Derive the character count directly from
                    the current message state.

                    React updates the displayed count whenever
                    the user modifies the message.
                  */}

                  <span className={styles.characterCount}>
                    {form.message.length}/1000 characters
                  </span>
                </div>

                {/* ========================================
                    FORM SUBMISSION CONTROL
                ======================================== */}

                {/* Trigger native validation and form submission. */}

                <button
                  type="submit"
                  className={styles.submitButton}
                >
                  <i className="bi bi-send" />
                  Send Message
                  <i className="bi bi-arrow-right" />
                </button>

                {/* ========================================
                    DEMONSTRATION FORM NOTICE
                ======================================== */}

                {/*
                  Inform users that the form demonstrates
                  frontend functionality without transmitting
                  their information to a backend server.
                */}

                <p className={styles.privacyNote}>
                  <i className="bi bi-info-circle" />
                  This is a demonstration form. Messages
                  are not transmitted to a server.
                </p>

                {/* ========================================
                    CONDITIONAL SUCCESS MESSAGE
                ======================================== */}

                {/*
                  Display confirmation only after submission.

                  Personalize the message using the current
                  name stored in React state.

                  role="status" allows assistive technologies
                  to announce the confirmation.
                */}

                {submitted && (
                  <div
                    className={styles.successMessage}
                    role="status"
                  >
                    <i className="bi bi-check-circle-fill" />

                    <div>
                      <strong>
                        Thank you, {form.name}!
                      </strong>

                      <p>
                        Your form has been validated
                        successfully. This demonstration
                        does not send emails.
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          EXPLORATION CALL TO ACTION
      ======================================== */}

      <section className={styles.bottomSection}>
        <div className="container">
          <span className={styles.eyebrow}>
            The City Is Calling
          </span>

          <h2>
            Your Next <span>Adventure Awaits.</span>
          </h2>

          <div className={styles.divider} />

          <p>
            Discover extraordinary destinations, iconic
            landmarks, and unforgettable experiences.
          </p>

          {/* Provide navigation to additional application features. */}

          <div className={styles.bottomActions}>

            {/* Navigate to the attractions collection. */}

            <Link
              href="/attractions"
              className={styles.goldButton}
            >
              Explore Attractions
              <i className="bi bi-arrow-right" />
            </Link>

            {/* Navigate to the five boroughs exploration page. */}

            <Link
              href="/boroughs"
              className={styles.outlineButton}
            >
              Discover the Boroughs
              <i className="bi bi-compass" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}