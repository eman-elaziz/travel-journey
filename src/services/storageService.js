const STORAGE_KEY = "travel-journey-trips";

function isValidTrip(trip) {
  return (
    trip &&
    typeof trip === "object" &&
    typeof trip.id === "string" &&
    typeof trip.destination === "string" &&
    typeof trip.startDate === "string" &&
    typeof trip.endDate === "string" &&
    typeof trip.travelers === "number" &&
    trip.budget &&
    typeof trip.budget.amount === "number" &&
    typeof trip.budget.currency === "string" &&
    Array.isArray(trip.interests) &&
    trip.preferences &&
    typeof trip.preferences === "object"
  );
}

export function getSavedTrips() {
  try {
    const savedTrips = localStorage.getItem(STORAGE_KEY);

    if (!savedTrips) return [];

    const parsedTrips = JSON.parse(savedTrips);

    if (!Array.isArray(parsedTrips)) {
      console.warn("Saved trips data is not an array.");
      return [];
    }

    return parsedTrips.filter(isValidTrip);
  } catch (error) {
    console.error("Failed to load saved trips:", error);
    return [];
  }
}

export function saveTrips(trips) {
  try {
    if (!Array.isArray(trips)) {
      throw new Error("Trips must be an array.");
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  } catch (error) {
    console.error("Failed to save trips:", error);
  }
}
