export function renderHomePage() {
  return `
    <section class="welcome-banner">
      <h2>Your next adventure starts here</h2>
      <p>
        Discover new destinations and create a journey
        designed around your preferences.
      </p>
      <a href="/plan" class="primary-button">
        Start planning →
      </a>
    </section>

    <section aria-labelledby="features-title">
      <h2 id="features-title" class="section-title">
        What would you like to do?
      </h2>

      <div class="feature-grid">
        <article class="feature-card">
          <h3>Plan a Trip</h3>
          <p>Choose your destination, dates, budget, and interests.</p>
        </article>

        <article class="feature-card">
          <h3>Explore Your Journey</h3>
          <p>View your personalised travel recommendations.</p>
        </article>

        <article class="feature-card">
          <h3>My Trips</h3>
          <p>Access your saved travel plans.</p>
        </article>
      </div>
    </section>
  `;
}
