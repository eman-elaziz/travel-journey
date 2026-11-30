import { geocodeCity } from "../services/weatherService.js";
import { getNearbyPlaces } from "../services/placesService.js";
import { renderPlaces } from "../pages/results.js";

export function initializePlacesController(tripStore) {
  let requestController = null;

  async function loadTripPlaces(trip) {
    const content = document.querySelector("#places-content");
    const retryButton = document.querySelector("#retry-places");

    if (!content || !trip) return;

    requestController?.abort();

    const controller = new AbortController();
    requestController = controller;

    content.textContent = "Loading nearby places...";

    if (retryButton) {
      retryButton.hidden = true;
    }

    try {
      const location = await geocodeCity(trip.destination, {
        signal: controller.signal,
      });

      const places = await getNearbyPlaces(location, {
        signal: controller.signal,
      });

      if (controller.signal.aborted) return;

      renderPlaces(places);
      return places;
    } catch (error) {
      console.error("Places error:", error);

      if (controller.signal.aborted) return [];

      content.textContent = error.message;

      if (retryButton) {
        retryButton.hidden = false;
      }
      return [];
    }
  }

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const retryButton = event.target.closest("#retry-places");

    if (!retryButton) return;

    const trips = tripStore.getState().trips;
    const latestTrip = trips[trips.length - 1];

    loadTripPlaces(latestTrip);
  });

  return {
    loadTripPlaces,
  };
}
