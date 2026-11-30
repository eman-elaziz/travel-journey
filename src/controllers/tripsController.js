import { renderTripsPage } from "../pages/trips.js";

export function initializeTripsController(tripStore) {
  // Update My Trips whenever the store changes
  const unsubscribe = tripStore.subscribe((state) => {
    if (window.location.pathname !== "/trips") return;

    const pageContent = document.querySelector("#page-content");

    if (pageContent) {
      pageContent.innerHTML = renderTripsPage(state.trips);
    }
  });

  // Handle trip deletion
  function handleDeleteTrip(event) {
    if (!(event.target instanceof Element)) return;

    const deleteButton = event.target.closest("[data-delete-trip]");

    if (!deleteButton) return;

    const tripId = deleteButton.dataset.deleteTrip;

    const confirmed = window.confirm(
      "Are you sure you want to delete this trip?",
    );

    if (!confirmed) return;

    tripStore.deleteTrip(tripId);
  }

  document.addEventListener("click", handleDeleteTrip);

  // Cleanup function
  return function cleanup() {
    unsubscribe();
    document.removeEventListener("click", handleDeleteTrip);
  };
}
