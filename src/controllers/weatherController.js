import { geocodeCity, getWeather } from "../services/weatherService.js";

import { renderWeather } from "../pages/results.js";

export function initializeWeatherController(tripStore) {
  let requestController = null;

  async function loadTripWeather(trip) {
    const content = document.querySelector("#weather-content");
    const retryButton = document.querySelector("#retry-weather");

    if (!content || !trip) return;

    // Cancel any previous request
    requestController?.abort();

    const controller = new AbortController();
    requestController = controller;

    content.textContent = "Loading weather...";

    if (retryButton) {
      retryButton.hidden = true;
    }

    try {
      const location = await geocodeCity(trip.destination, {
        signal: controller.signal,
      });

      if (controller.signal.aborted) return;

      const weather = await getWeather(location, {
        signal: controller.signal,
      });

      if (controller.signal.aborted) return;

      const tripWeather = weather.filter((day) => {
        return day.date >= trip.startDate && day.date <= trip.endDate;
      });

      renderWeather(tripWeather, trip);
      return tripWeather;
    } catch (error) {
      if (error.name === "AbortError") return [];

      content.textContent = error.message;

      if (retryButton) {
        retryButton.hidden = false;
      }
      return [];
    }
  }

  document.addEventListener("click", (event) => {
    const retryButton = event.target.closest("#retry-weather");

    if (!retryButton) return;

    const trips = tripStore.getState().trips;
    const latestTrip = trips[trips.length - 1];

    loadTripWeather(latestTrip);
  });

  return {
    loadTripWeather,
  };
}
