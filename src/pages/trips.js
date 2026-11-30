function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[char];
  });
}

export function renderTripsPage(trips) {
  if (trips.length === 0) {
    return `
      <section class="empty-state">
        <h2>No trips yet</h2>
        <p>You haven't planned any trips. Start creating your next adventure!</p>
        <a href="/plan" class="primary-button">Plan a Trip →</a>
      </section>
    `;
  }

  return `
    <section>
      <h2 class="section-title">Your Saved Trips</h2>

      <div class="trips-grid">
        ${trips
          .map(
            (trip) => `
          <article class="trip-card">
            <h3>${escapeHTML(trip.destination)}</h3>

            <p>
              ${escapeHTML(trip.startDate)}
              — 
              ${escapeHTML(trip.endDate)}
            </p>

            <p>
              ${trip.travelers} traveler(s)
            </p>

            <p>
              Budget: ${trip.budget.amount}
              ${escapeHTML(trip.budget.currency)}
            </p>

            <a href="/trips/${encodeURIComponent(trip.id)}">
              View details →
            </a>
            <button
  type="button"
  class="delete-trip-button"
  data-delete-trip="${escapeHTML(trip.id)}"
>
  Delete Trip
</button>
          </article>
        `,
          )
          .join("")}
      </div>
    </section>
  `;
}
