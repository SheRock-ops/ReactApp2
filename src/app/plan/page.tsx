"use client";

/* ========================================
   NYC UNBOUND — TRIP PLANNER
   Route: /plan
======================================== */

// React hooks manage form state and restore saved trips.
import { useEffect, useState } from "react";
// Component-scoped CSS Module styles.
import styles from "./plan.module.css";

// Available boroughs for the multi-select controls.
const boroughOptions = [
  "Manhattan",
  "Brooklyn",
  "Queens",
  "The Bronx",
  "Staten Island",
];

// Travel preferences used to customize evening activities.
const interestOptions = [
  "Iconic Landmarks",
  "Arts & Culture",
  "Food & Dining",
  "Shopping",
  "Nature & Parks",
  "Entertainment",
];

// Map each borough to its predefined destination suggestions.
const destinations: Record<string, string[]> = {
  Manhattan: [
    "Times Square",
    "Central Park",
    "Empire State Building",
    "Metropolitan Museum of Art",
    "Broadway",
  ],
  Brooklyn: [
    "Brooklyn Bridge",
    "DUMBO",
    "Prospect Park",
    "Coney Island",
  ],
  Queens: [
    "Flushing Meadows Corona Park",
    "Museum of the Moving Image",
    "Astoria",
  ],
  "The Bronx": [
    "Bronx Zoo",
    "New York Botanical Garden",
    "Yankee Stadium",
  ],
  "Staten Island": [
    "Staten Island Ferry",
    "Snug Harbor Cultural Center",
    "Fort Wadsworth",
  ],
};

// Map each travel interest to a suggested activity.
const interestActivities: Record<string, string> = {
  "Iconic Landmarks": "Explore famous landmarks",
  "Arts & Culture": "Visit a museum or gallery",
  "Food & Dining": "Discover local restaurants",
  Shopping: "Explore local shops and boutiques",
  "Nature & Parks": "Enjoy a scenic outdoor walk",
  Entertainment: "Experience local entertainment",
};

// Type-safe model for the controlled trip planning form.
interface TripPlan {
  travelerName: string;
  arrivalDate: string;
  departureDate: string;
  travelers: number;
  dailyBudget: number;
  boroughs: string[];
  interests: string[];
}

// Model for a single day of the generated itinerary.
interface ItineraryDay {
  day: number;
  borough: string;
  morning: string;
  afternoon: string;
  evening: string;
}

// Default form values used on initialization and reset.
const initialPlan: TripPlan = {
  travelerName: "",
  arrivalDate: "",
  departureDate: "",
  travelers: 1,
  dailyBudget: 150,
  boroughs: ["Manhattan"],
  interests: ["Iconic Landmarks"],
};

/**
 * Interactive trip planner with validation, itinerary generation,
 * budget estimation, and browser-based persistence.
 */
export default function PlanPage() {
  // Store form inputs, generated days, and user feedback separately.
  const [plan, setPlan] = useState<TripPlan>(initialPlan);
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Restore the saved trip after mounting in the browser.
  useEffect(() => {
    // Defer the storage read and resulting state updates.
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem("nyc-unbound-trip");

        if (saved) {
          const data = JSON.parse(saved);
          setPlan(data.plan);
          setItinerary(data.itinerary);
        }
      } catch {
        setError("Unable to load your saved trip.");
      }
    }, 0);

    // Cancel pending work when the component unmounts.
    return () => window.clearTimeout(timer);
  }, []);

  // Calculate inclusive travel days from the selected dates.
  const duration =
    plan.arrivalDate && plan.departureDate
      ? Math.max(
          0,
          Math.round(
            (new Date(plan.departureDate).getTime() -
              new Date(plan.arrivalDate).getTime()) /
              86400000
          ) + 1
        )
      : 0;

  // Derive the group spending estimate from days, travelers, and daily budget.
  const totalBudget =
    duration * plan.travelers * plan.dailyBudget;

  // Generic key and indexed value types enforce matching form field types.
  function updatePlan<K extends keyof TripPlan>(
    key: K,
    value: TripPlan[K]
  ) {
    // Preserve unchanged fields using an immutable functional update.
    setPlan((previous) => ({
      ...previous,
      [key]: value,
    }));

    // Invalidate generated results and feedback when the plan changes.
    setItinerary([]);
    setMessage("");
    setError("");
  }

  // Add or remove a borough or interest without mutating the array.
  function toggleOption(
    key: "boroughs" | "interests",
    value: string
  ) {
    const selected = plan[key];

    updatePlan(
      key,
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    );
  }

  // Validate the form before generating suggested activities.
  function generateItinerary() {
    setError("");
    setMessage("");

    // Require a non-blank traveler name.
    if (!plan.travelerName.trim()) {
      setError("Please enter your name.");
      return;
    }

    // Require both travel dates.
    if (!plan.arrivalDate || !plan.departureDate) {
      setError("Please select your travel dates.");
      return;
    }

    // Limit the trip to a duration of 1–30 days.
    if (duration < 1 || duration > 30) {
      setError("Please select a trip between 1 and 30 days.");
      return;
    }

    // Validate the traveler count and finite positive spending allowance.
    if (
      !Number.isInteger(plan.travelers) ||
      plan.travelers < 1 ||
      plan.travelers > 20 ||
      !Number.isFinite(plan.dailyBudget) ||
      plan.dailyBudget < 1
    ) {
      setError("Please enter a valid traveler count and budget.");
      return;
    }

    // Require at least one borough.
    if (plan.boroughs.length === 0) {
      setError("Please select at least one borough.");
      return;
    }

    // Require at least one travel interest.
    if (plan.interests.length === 0) {
      setError("Please select at least one travel interest.");
      return;
    }

    // Generate one itinerary entry per day using predefined suggestions.
    const generated = Array.from(
      { length: duration },
      (_, index) => {
        // Cycle through selected boroughs using the remainder operator.
        const borough =
          plan.boroughs[index % plan.boroughs.length];

        const places = destinations[borough];

        // Cycle through selected interests for evening activities.
        const interest =
          plan.interests[index % plan.interests.length];

        // Assign morning, afternoon, and evening suggestions.
        return {
          day: index + 1,
          borough,
          morning: places[index % places.length],
          afternoon: places[(index + 1) % places.length],
          evening: interestActivities[interest],
        };
      }
    );

    setItinerary(generated);
    setMessage("Your personalized NYC adventure is ready!");
  }

  // Persist the current plan and generated itinerary as JSON in localStorage.
  function saveTrip() {
    if (itinerary.length === 0) {
      setError("Please generate your itinerary first.");
      return;
    }

    try {
      localStorage.setItem(
        "nyc-unbound-trip",
        JSON.stringify({ plan, itinerary })
      );

      setError("");
      setMessage("Your trip has been successfully saved!");
    } catch {
      setError("Unable to save your trip.");
    }
  }

  // Restore default inputs and remove the saved trip from browser storage.
  function resetTrip() {
    setPlan(initialPlan);
    setItinerary([]);
    setError("");
    setMessage("");

    try {
      localStorage.removeItem("nyc-unbound-trip");
    } catch {
      setError("Unable to remove your saved trip.");
    }
  }

  // Format spending estimates as US dollar currency.
  function formatMoney(amount: number) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(amount);
  }

  return (
    <main className={styles.page}>
      {/* Hero introduction and travel planning message. */}
      <section className={styles.hero}>
        <div className="container">
          <span className={styles.eyebrow}>
            <i className="bi bi-airplane" /> YOUR ADVENTURE BEGINS
          </span>

          <h1>
            Plan Your <span>Extraordinary Journey.</span>
          </h1>

          <div className={styles.goldLine} />

          <p>
            Your city. Your pace. Your adventure.
            Create a personalized New York City experience
            designed around you.
          </p>
        </div>
      </section>

      {/* Planner form and live budget summary. */}
      <section className={styles.plannerSection}>
        <div className="container">
          <div className={styles.plannerGrid}>
            {/* Prevent native submission and generate the itinerary in React. */}
            <form
              className={styles.formCard}
              onSubmit={(event) => {
                event.preventDefault();
                generateItinerary();
              }}
            >
              <span className={styles.sectionLabel}>
                DESIGN YOUR EXPERIENCE
              </span>

              <h2>Build Your NYC Adventure</h2>

              {/* Controlled inputs synchronize form values with React state. */}
              <div className={styles.formGrid}>
                <div className={styles.fullWidth}>
                  <label htmlFor="travelerName">
                    Traveler Name
                  </label>

                  <input
                    id="travelerName"
                    type="text"
                    placeholder="Enter your name"
                    value={plan.travelerName}
                    onChange={(event) =>
                      updatePlan("travelerName", event.target.value)
                    }
                    required
                  />
                </div>

                <div>
                  <label htmlFor="arrivalDate">
                    Arrival Date
                  </label>

                  <input
                    id="arrivalDate"
                    type="date"
                    value={plan.arrivalDate}
                    onChange={(event) =>
                      updatePlan("arrivalDate", event.target.value)
                    }
                    required
                  />
                </div>

                <div>
                  <label htmlFor="departureDate">
                    Departure Date
                  </label>

                  <input
                    id="departureDate"
                    type="date"
                    min={plan.arrivalDate || undefined}
                    value={plan.departureDate}
                    onChange={(event) =>
                      updatePlan("departureDate", event.target.value)
                    }
                    required
                  />
                </div>

                <div>
                  <label htmlFor="travelers">
                    Number of Travelers
                  </label>

                  <input
                    id="travelers"
                    type="number"
                    min="1"
                    max="20"
                    value={plan.travelers}
                    onChange={(event) =>
                      updatePlan(
                        "travelers",
                        Number(event.target.value)
                      )
                    }
                    required
                  />
                </div>

                <div>
                  <label htmlFor="dailyBudget">
                    Daily Budget per Person (USD)
                  </label>

                  <input
                    id="dailyBudget"
                    type="number"
                    min="1"
                    step="0.01"
                    value={plan.dailyBudget}
                    onChange={(event) =>
                      updatePlan(
                        "dailyBudget",
                        Number(event.target.value)
                      )
                    }
                    required
                  />
                </div>
              </div>

              {/* Borough selection uses toggle buttons with accessible pressed states. */}
              <fieldset className={styles.optionSection}>
                <legend>Which boroughs would you like to explore?</legend>

                <div className={styles.options}>
                  {boroughOptions.map((borough) => (
                    <button
                      key={borough}
                      type="button"
                      aria-pressed={plan.boroughs.includes(borough)}
                      className={
                        plan.boroughs.includes(borough)
                          ? styles.selected
                          : styles.option
                      }
                      onClick={() =>
                        toggleOption("boroughs", borough)
                      }
                    >
                      <i className="bi bi-geo-alt" />
                      {borough}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Interest selection controls the suggested evening activities. */}
              <fieldset className={styles.optionSection}>
                <legend>What inspires your adventure?</legend>

                <div className={styles.options}>
                  {interestOptions.map((interest) => (
                    <button
                      key={interest}
                      type="button"
                      aria-pressed={plan.interests.includes(interest)}
                      className={
                        plan.interests.includes(interest)
                          ? styles.selected
                          : styles.option
                      }
                      onClick={() =>
                        toggleOption("interests", interest)
                      }
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Announce validation errors and successful operations. */}
              {error && (
                <p role="alert" className={styles.error}>
                  {error}
                </p>
              )}

              {message && (
                <p role="status" className={styles.success}>
                  {message}
                </p>
              )}

              {/* Submit the form or reset the planner. */}
              <div className={styles.actions}>
                <button
                  type="submit"
                  className={styles.primaryButton}
                >
                  <i className="bi bi-stars" />
                  Generate My Itinerary
                </button>

                <button
                  type="button"
                  className={styles.resetButton}
                  onClick={resetTrip}
                >
                  <i className="bi bi-arrow-counterclockwise" />
                  Reset
                </button>
              </div>
            </form>

            {/* Display derived trip totals and the estimated spending budget. */}
            <aside className={styles.summaryCard}>
              <div className={styles.summaryIcon}>
                <i className="bi bi-luggage" />
              </div>

              <span className={styles.sectionLabel}>
                YOUR JOURNEY AT A GLANCE
              </span>

              <h2>Trip Summary</h2>

              <div className={styles.summaryRow}>
                <span>Travel Days</span>
                <strong>{duration}</strong>
              </div>

              <div className={styles.summaryRow}>
                <span>Travelers</span>
                <strong>{plan.travelers}</strong>
              </div>

              <div className={styles.summaryRow}>
                <span>Boroughs</span>
                <strong>{plan.boroughs.length}</strong>
              </div>

              <div className={styles.summaryRow}>
                <span>Travel Interests</span>
                <strong>{plan.interests.length}</strong>
              </div>

              <div className={styles.summaryRow}>
                <span>Daily Budget per Person</span>
                <strong>{formatMoney(plan.dailyBudget)}</strong>
              </div>

              <div className={styles.budget}>
                <span>Estimated Spending Budget</span>
                <strong>{formatMoney(totalBudget)}</strong>
                <small>USD · Based on your preferences</small>
              </div>

              <p className={styles.summaryNote}>
                This estimate reflects your selected daily
                spending allowance. Flights, accommodation,
                and additional expenses are not calculated
                separately.
              </p>

              {/* Saving is available only after an itinerary has been generated. */}
              <button
                type="button"
                className={styles.saveButton}
                onClick={saveTrip}
                disabled={itinerary.length === 0}
              >
                <i className="bi bi-bookmark-heart" />
                Save My Trip
              </button>
            </aside>
          </div>
        </div>
      </section>

      {/* Render the personalized itinerary only when generated days exist. */}
      {itinerary.length > 0 && (
        <section className={styles.itinerarySection}>
          <div className="container">
            <div className={styles.sectionHeading}>
              <span className={styles.sectionLabel}>
                YOUR PERSONALIZED EXPERIENCE
              </span>

              <h2>
                {plan.travelerName.trim()}&apos;s NYC Adventure
              </h2>

              <div className={styles.goldLine} />

              <p>
                Every day is a new opportunity to discover
                the extraordinary.
              </p>
            </div>

            {/* Render each itinerary day using its day number as the React key. */}
            <div className={styles.itineraryGrid}>
              {itinerary.map((item) => (
                <article
                  key={item.day}
                  className={styles.dayCard}
                >
                  <div className={styles.dayHeader}>
                    <span>
                      DAY {String(item.day).padStart(2, "0")}
                    </span>
                    <h3>{item.borough}</h3>
                  </div>

                  {/* Present suggested activities by time of day. */}
                  <div className={styles.dayContent}>
                    <div className={styles.activity}>
                      <i className="bi bi-sunrise" />
                      <div>
                        <small>MORNING</small>
                        <p>{item.morning}</p>
                      </div>
                    </div>

                    <div className={styles.activity}>
                      <i className="bi bi-sun" />
                      <div>
                        <small>AFTERNOON</small>
                        <p>{item.afternoon}</p>
                      </div>
                    </div>

                    <div className={styles.activity}>
                      <i className="bi bi-moon-stars" />
                      <div>
                        <small>EVENING</small>
                        <p>{item.evening}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Clarify that suggestions are not verified bookings or schedules. */}
            <p className={styles.itineraryNote}>
              Suggested activities only. Check opening hours,
              transportation, and ticket availability before visiting.
            </p>

            {/* Provide persistence and native browser printing actions. */}
            <div className={styles.bottomActions}>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={saveTrip}
              >
                <i className="bi bi-bookmark-heart" />
                Save My Adventure
              </button>

              <button
                type="button"
                className={styles.printButton}
                onClick={() => window.print()}
              >
                <i className="bi bi-printer" />
                Print Itinerary
              </button>

              {message && <p role="status">{message}</p>}
              {error && <p role="alert">{error}</p>}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
