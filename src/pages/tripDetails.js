function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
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

export function renderTripDetailsPage(trip) {
  if (!trip) {
    return `
      <section class="empty-state">
        <h2>Trip not found</h2>
        <p>This trip doesn't exist or may have been deleted.</p>
        <a href="/trips" class="primary-button">Back to My Trips</a>
      </section>
    `;
  }

  return `
    <section class="trip-details">
      <a href="/trips" class="back-link">← Back to My Trips</a>

      <h2>${escapeHTML(trip.destination)}</h2>

      <div class="details-card">
        <h3>Trip Information</h3>

        <p><strong>Start date:</strong> ${escapeHTML(trip.startDate)}</p>
        <p><strong>End date:</strong> ${escapeHTML(trip.endDate)}</p>
        <p><strong>Travelers:</strong> ${trip.travelers}</p>
        <p><strong>Budget:</strong> ${trip.budget.amount} ${escapeHTML(trip.budget.currency)}</p>
      </div>

      <div class="details-card">
        <h3>Your Interests</h3>
        <p>${trip.interests.map(escapeHTML).join(", ")}</p>
      </div>

      <div class="details-card">
        <h3>Preferences</h3>
        <p><strong>Hotel rating:</strong> ${escapeHTML(trip.preferences.hotelRating)}</p>
        <p><strong>Flight class:</strong> ${escapeHTML(trip.preferences.flightClass)}</p>
        <p><strong>Weather:</strong> ${escapeHTML(trip.preferences.weather)}</p>
        <p><strong>Travel pace:</strong> ${escapeHTML(trip.preferences.pace)}</p>
      </div>

      ${
        trip.notes
          ? `
            <div class="details-card">
              <h3>Additional Notes</h3>
              <p>${escapeHTML(trip.notes)}</p>
            </div>
          `
          : ""
      }
    </section>
  `;
}
