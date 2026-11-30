import "./style.css";
import "leaflet/dist/leaflet.css";

import { createRouter } from "./router/router.js";
import { createRoutes } from "./router/routes.js";

import { tripStore } from "./store/tripStore.js";

import { initializeTripForm } from "./controllers/tripFormController.js";
import { initializeWeatherController } from "./controllers/weatherController.js";
import { initializeTripsController } from "./controllers/tripsController.js";
import { initializePlacesController } from "./controllers/placesController.js";
import { initializeMapController } from "./controllers/mapController.js";

import { createTripContext } from "./models/tripContext.js";
import { generateItinerary } from "./services/aiService.js";
import { renderAIItinerary } from "./pages/results.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <div class="app-layout">
    <aside class="sidebar">
      <a href="/" class="brand">
        Travel <span>Journey</span>
      </a>

      <nav aria-label="Main navigation">
        <ul class="nav-list">
          <li><a href="/" class="nav-link">Home</a></li>
          <li><a href="/plan" class="nav-link">Plan a Trip</a></li>
          <li><a href="/results" class="nav-link">My Journey</a></li>
          <li><a href="/trips" class="nav-link">My Trips</a></li>
        </ul>
      </nav>

      <div class="sidebar-footer">
        Better journeys,<br />
        brighter tomorrows.
      </div>
    </aside>

    <main class="main-content">
      <header class="topbar">
        <div>
          <h1 id="page-title" class="page-title"></h1>
          <p id="page-subtitle" class="page-subtitle"></p>
        </div>

        <span class="user-label">Travel Planner</span>
      </header>

      <div id="page-content"></div>
    </main>
  </div>
`;

const pageTitle = document.querySelector("#page-title");
const pageSubtitle = document.querySelector("#page-subtitle");
const pageContent = document.querySelector("#page-content");

// Initialize controllers
const weatherController = initializeWeatherController(tripStore);
const placesController = initializePlacesController(tripStore);
const mapController = initializeMapController();

const routes = createRoutes(tripStore);

async function renderRoute(route, params) {
  if (!route) {
    pageTitle.textContent = "Page Not Found";
    pageSubtitle.textContent = "The page you requested does not exist.";

    pageContent.innerHTML = `
      <section class="feature-card">
        <h2>404 — Page Not Found</h2>
        <p>Try returning to the home page.</p>
        <a href="/" class="primary-button">Go Home</a>
      </section>
    `;
  } else {
    pageTitle.textContent = route.title;
    pageSubtitle.textContent = route.subtitle;

    pageContent.innerHTML = route.render(params);

    if (window.location.pathname === "/results") {
      const trips = tripStore.getState().trips;
      const latestTrip = trips.at(-1);

      if (latestTrip) {
        const weatherPromise = weatherController.loadTripWeather(latestTrip);

        const placesPromise = placesController.loadTripPlaces(latestTrip);

        mapController.loadTripMap(latestTrip);

        const [weather, places] = await Promise.all([
          weatherPromise,
          placesPromise,
        ]);

        const context = createTripContext(latestTrip, weather, places);

        try {
          const response = await generateItinerary(context);
          if (response.success) {
            renderAIItinerary(
              response.data,
              latestTrip.budget.currency,
              latestTrip.budget.amount,
            );
          }

          console.log("Backend response:", response);
        } catch (error) {
          console.error("AI request failed:", error);
        }
      }
    }
  }

  // Update active navigation link
  const currentPath = window.location.pathname;

  document.querySelectorAll(".nav-link").forEach((link) => {
    const isActive = link.getAttribute("href") === currentPath;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

// Initialize router
createRouter(routes, renderRoute);

// Initialize form and saved trips controllers
initializeTripForm(tripStore);
initializeTripsController(tripStore);
