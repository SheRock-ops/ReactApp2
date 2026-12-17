"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import styles from "./contact.module.css";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitted(true);
  }

  return (
    <main className={styles.contactPage}>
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

      <section className={styles.contactSection}>
        <div className="container">
          <div className={styles.contactGrid}>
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

            <div className={styles.formCard}>
              <span className={styles.formEyebrow}>
                We&apos;d Love to Hear From You
              </span>

              <h2>Send Us a Message.</h2>

              <p className={styles.formDescription}>
                Complete the form below to prepare your
                inquiry.
              </p>

              <form
                className={styles.form}
                onSubmit={handleSubmit}
              >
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

                  <span className={styles.characterCount}>
                    {form.message.length}/1000 characters
                  </span>
                </div>

                <button
                  type="submit"
                  className={styles.submitButton}
                >
                  <i className="bi bi-send" />
                  Send Message
                  <i className="bi bi-arrow-right" />
                </button>

                <p className={styles.privacyNote}>
                  <i className="bi bi-info-circle" />
                  This is a demonstration form. Messages
                  are not transmitted to a server.
                </p>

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

          <div className={styles.bottomActions}>
            <Link
              href="/attractions"
              className={styles.goldButton}
            >
              Explore Attractions
              <i className="bi bi-arrow-right" />
            </Link>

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