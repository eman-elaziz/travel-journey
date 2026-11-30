import { calculateBudget } from "../utils/budgetCalculator.js";

function getWeatherDescription(code) {
  const descriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    80: "Rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    95: "Thunderstorm",
  };

  return descriptions[code] ?? "Unknown weather";
}

function getWeatherIcon(code) {
  if (code === 0) return "☀️";
  if ([1, 2].includes(code)) return "🌤️";
  if (code === 3) return "☁️";
  if ([45, 48].includes(code)) return "🌫️";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
    return "🌧️";
  }
  if ([71, 73, 75].includes(code)) return "❄️";
  if (code === 95) return "⛈️";

  return "🌡️";
}

export function renderResultsPage(trip) {
  if (!trip) {
    return `
      <section class="empty-state">
        <h2>No trip selected</h2>
        <p>Please plan a trip first to see your journey.</p>
        <a href="/plan" class="primary-button">Plan a Trip →</a>
      </section>
    `;
  }
  const budgetBreakdown = calculateBudget(trip.budget.amount);
  const start = new Date(`${trip.startDate}T00:00:00Z`);
  const end = new Date(`${trip.endDate}T00:00:00Z`);

  const tripDuration = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;

  const dailyBudget = trip.budget.amount / tripDuration;
  return `
    <section class="results-page">
   
<div class="results-header">
  <div class="results-heading">
    <div>
      <p class="results-eyebrow">YOUR TRAVEL PLAN</p>
      <h2>${escapeHTML(trip.destination)}</h2>
      <p class="results-date">
        ${escapeHTML(trip.startDate)}
        — ${escapeHTML(trip.endDate)}
      </p>
    </div>

    <span class="trip-status">Your Journey</span>
  </div>

  <div class="trip-summary-grid">

    <article class="summary-card">
      <div class="summary-icon">📍</div>
      <div>
        <p>Destination</p>
        <h4>${escapeHTML(trip.destination)}</h4>
      </div>
    </article>

    <article class="summary-card">
      <div class="summary-icon">📅</div>
      <div>
        <p>Duration</p>
        <h4>${tripDuration} Days</h4>
      </div>
    </article>

    <article class="summary-card">
      <div class="summary-icon">👥</div>
      <div>
        <p>Travelers</p>
        <h4>${trip.travelers} People</h4>
      </div>
    </article>

    <article class="summary-card">
      <div class="summary-icon">💰</div>
      <div>
        <p>Total Budget</p>
        <h4>
          ${trip.budget.amount.toLocaleString()}
          ${escapeHTML(trip.budget.currency)}
        </h4>
      </div>
    </article>

  </div>
</div>


    
<section class="itinerary-section">
  <h3 class="section-title">Your AI Itinerary</h3>

  <div id="itinerary-content" class="itinerary-content">
    <p>Generating your personalized itinerary...</p>
  </div>
</section>

<section class="packing-section">
  <h3 class="section-title">Packing List</h3>

  <div id="packing-content">
    <p>Your packing list will appear here.</p>
  </div>
</section>

<section class="tips-section">
  <h3 class="section-title">Travel Tips</h3>

  <div id="tips-content">
    <p>Travel tips will appear here.</p>
  </div>
</section>

    </section>

<section class="budget-section">
  <h3 class="section-title">Budget Breakdown</h3>

  <div class="budget-summary">
    <p>Total Budget</p>
    <h4>
      ${trip.budget.amount.toLocaleString()}
      ${escapeHTML(trip.budget.currency)}
    </h4>
  </div>
  <div
  id="ai-budget-comparison"
  class="ai-budget-comparison"
>
  <p>Calculating your estimated trip cost...</p>
</div>

  <div class="budget-list">
    ${budgetBreakdown
      .map(
        (item) => `
      <div class="budget-item">
        <div class="budget-item-header">
          <span class="budget-category">
            ${escapeHTML(item.category)}
          </span>

          <span>
            ${item.amount.toLocaleString()}
            ${escapeHTML(trip.budget.currency)}
          </span>
        </div>

        <div
          class="budget-progress"
          role="progressbar"
          aria-label="${escapeHTML(item.category)} budget allocation"
          aria-valuenow="${item.percentage}"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div
            class="budget-progress-fill"
            style="width: ${item.percentage}%"
          ></div>
        </div>

        <small>${item.percentage}% of total budget</small>
      </div>
    `,
      )
      .join("")}
  </div>

  <p class="budget-note">
    These amounts are estimated allocations, not live travel prices.
  </p>
</section>
<section class="weather-section">
  <h3 class="section-title">Destination Weather</h3>

  <div id="weather-content" class="weather-content">
    <p>Weather information will appear here.</p>
  </div>

  <button
    type="button"
    id="retry-weather"
    class="secondary-button"
    hidden
  >
    Try Again
  </button>
</section>
<section class="places-section">
  <h3 class="section-title">Recommended Places</h3>
  <p class="data-source-note">
  Sample recommendations — mock data, not live search results.
</p>

  <div id="places-content" class="places-content">
    <p>Nearby places will appear here.</p>
  </div>

  <button
    type="button"
    id="retry-places"
    class="secondary-button"
    hidden
  >
    Try Again
  </button>
</section>

<section class="map-section">
  <h3 class="section-title">Explore on Map</h3>

  <p class="map-description">
    Explore your destination and recommended places.
  </p>

  <div
    id="trip-map"
    class="trip-map"
    aria-label="Interactive map showing your destination and recommended places"
  ></div>

  <p id="map-status" class="map-status" aria-live="polite">
    Map will appear here.
  </p>
</section>


  `;
}

export function renderAIItinerary(itinerary, currency, budgetAmount) {
  const itineraryContent = document.querySelector("#itinerary-content");
  const packingContent = document.querySelector("#packing-content");
  const tipsContent = document.querySelector("#tips-content");

  if (!itineraryContent) return;

  if (!itinerary || !Array.isArray(itinerary.days)) {
    itineraryContent.textContent =
      "Unable to generate your itinerary. Please try again.";
    return;
  }

  itineraryContent.innerHTML = itinerary.days
    .map(
      (day, index) => `
        <article class="itinerary-day">
          <h4>
            Day ${index + 1}: ${escapeHTML(day.dayTitle)}
            <small>${escapeHTML(day.date)}</small>
          </h4>

          <div class="activity-card">
            <span class="activity-period">Morning</span>
            <p>${escapeHTML(day.morning)}</p>
          </div>

          <div class="activity-card">
            <span class="activity-period">Afternoon</span>
            <p>${escapeHTML(day.afternoon)}</p>
          </div>

          <div class="activity-card">
            <span class="activity-period">Evening</span>
            <p>${escapeHTML(day.evening)}</p>
          </div>

          <p class="daily-cost">
            Estimated daily cost:
            ${day.dailyEstimatedCost.toLocaleString()}
            ${escapeHTML(currency)}
          </p>
        </article>
      `,
    )
    .join("");

  if (packingContent) {
    packingContent.innerHTML = `
      <ul>
        ${itinerary.packingList
          .map((item) => `<li>${escapeHTML(item)}</li>`)
          .join("")}
      </ul>
    `;
  }

  if (tipsContent) {
    tipsContent.innerHTML = `
      <ul>
        ${itinerary.tips.map((tip) => `<li>${escapeHTML(tip)}</li>`).join("")}
      </ul>
    `;
  }
  const budgetComparison = document.querySelector("#ai-budget-comparison");

  if (budgetComparison) {
    const estimatedTotal = itinerary.days.reduce(
      (total, day) => total + day.dailyEstimatedCost,
      0,
    );

    const difference = budgetAmount - estimatedTotal;

    const averageDailyCost = estimatedTotal / itinerary.days.length;

    const isWithinBudget = difference >= 0;

    budgetComparison.innerHTML = `
    <div class="budget-comparison-grid">

      <div class="budget-comparison-item">
        <p>AI Estimated Total</p>
        <h4>
          ${estimatedTotal.toLocaleString()}
          ${escapeHTML(currency)}
        </h4>
      </div>

      <div class="budget-comparison-item">
        <p>Average Daily Cost</p>
        <h4>
          ${averageDailyCost.toLocaleString(undefined, {
            maximumFractionDigits: 2,
          })}
          ${escapeHTML(currency)}
        </h4>
      </div>

      <div class="budget-comparison-item">
        <p>${isWithinBudget ? "Remaining Budget" : "Over Budget"}</p>
        <h4 class="${isWithinBudget ? "budget-positive" : "budget-negative"}">
          ${Math.abs(difference).toLocaleString(undefined, {
            maximumFractionDigits: 2,
          })}
          ${escapeHTML(currency)}
        </h4>
      </div>

    </div>

    <p class="budget-status ${isWithinBudget ? "within-budget" : "over-budget"}">
      ${
        isWithinBudget
          ? "Your estimated trip cost is within your budget."
          : "Your estimated trip cost exceeds your budget."
      }
    </p>
  `;
  }
}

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

export function renderWeather(weather, trip) {
  const content = document.querySelector("#weather-content");
  if (!content) return;

  if (!weather.length) {
    content.textContent =
      "Weather forecast is not available for these trip dates yet.";
    return;
  }

  content.innerHTML = weather
    .map(
      (day) => `
      <article class="weather-card">
        <div class="weather-card-header">
          <h4>${escapeHTML(day.date)}</h4>
          <span class="weather-icon">
            ${getWeatherIcon(day.weatherCode)}
          </span>
        </div>

        <p class="weather-description">
          ${getWeatherDescription(day.weatherCode)}
        </p>

        <div class="weather-temperatures">
          <div>
            <span>Max</span>
            <strong>${day.maxTemperature ?? "N/A"}°C</strong>
          </div>

          <div>
            <span>Min</span>
            <strong>${day.minTemperature ?? "N/A"}°C</strong>
          </div>
        </div>

        <p class="weather-rain">
          💧 Rain probability:
          ${day.precipitationProbability ?? "N/A"}%
        </p>
      </article>
    `,
    )
    .join("");
}

export function renderPlaces(places) {
  const content = document.querySelector("#places-content");

  if (!content) return;

  if (!places.length) {
    content.textContent = "No nearby places were found for this destination.";
    return;
  }

  content.innerHTML = places
    .map(
      (place) => `
        <article class="place-card">
          <h4>${escapeHTML(place.name)}</h4>

          <p class="place-category">
            ${escapeHTML(place.category)}
          </p>

          ${place.address ? `<p>${escapeHTML(place.address)}</p>` : ""}

          ${
            place.website
              ? `<a
                  href="${escapeHTML(place.website)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Website
                </a>`
              : ""
          }

          ${
            Number.isFinite(place.latitude) && Number.isFinite(place.longitude)
              ? `<button
                  type="button"
                  class="place-map-button"
                  data-lat="${place.latitude}"
                  data-lon="${place.longitude}"
                  data-place-name="${escapeHTML(place.name)}"
                >
                  Show on Map
                </button>`
              : ""
          }
        </article>
      `,
    )
    .join("");
}
