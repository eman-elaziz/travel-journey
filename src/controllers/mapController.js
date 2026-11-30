import L from "leaflet";
import { geocodeCity } from "../services/weatherService.js";
import { getNearbyPlaces } from "../services/placesService.js";

let map = null;
let requestController = null;
const placeMarkers = new Map();

export function initializeMapController() {
  async function loadTripMap(trip) {
    const mapElement = document.querySelector("#trip-map");
    const statusElement = document.querySelector("#map-status");

    if (!mapElement || !trip) return;

    requestController?.abort();

    const controller = new AbortController();
    requestController = controller;

    statusElement.textContent = "Loading map...";

    try {
      const location = await geocodeCity(trip.destination, {
        signal: controller.signal,
      });

      if (controller.signal.aborted) return;

      const places = await getNearbyPlaces(location, {
        signal: controller.signal,
      });

      if (controller.signal.aborted) return;

      // Remove the previous map before creating a new one
      if (map) {
        map.remove();
        map = null;
      }

      map = L.map(mapElement).setView(
        [location.latitude, location.longitude],
        12,
      );

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);
      placeMarkers.clear();

      // Destination marker
      L.circleMarker([location.latitude, location.longitude], { radius: 10 })
        .addTo(map)
        .bindPopup(`Destination: ${location.name}`);

      // Recommended places markers
      places.forEach((place) => {
        const marker = L.circleMarker([place.latitude, place.longitude], {
          radius: 7,
        })
          .addTo(map)
          .bindPopup(place.name);

        const key = `${place.latitude},${place.longitude}`;

        placeMarkers.set(key, marker);
      });

      statusElement.textContent = places.length
        ? `Showing ${places.length} sample places near ${location.name}.`
        : `No sample places available for ${location.name}.`;
    } catch (error) {
      if (error.name === "AbortError") return;

      console.error("Map error:", error);
      statusElement.textContent = "Unable to load the map. Please try again.";
    }
  }
  function focusOnPlace(latitude, longitude) {
    if (!map) return;

    const key = `${latitude},${longitude}`;
    const marker = placeMarkers.get(key);

    if (!marker) return;

    map.setView([latitude, longitude], 16);
    marker.openPopup();
  }
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".place-map-button");

    if (!button) return;

    const latitude = Number(button.dataset.lat);
    const longitude = Number(button.dataset.lon);

    focusOnPlace(latitude, longitude);
  });

  return { loadTripMap, focusOnPlace };
}
