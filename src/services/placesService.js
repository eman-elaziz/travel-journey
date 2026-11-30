import { mockPlaces } from "../data/mockPlaces.js";

export async function getNearbyPlaces(location, options = {}) {
  if (
    !Number.isFinite(location?.latitude) ||
    !Number.isFinite(location?.longitude)
  ) {
    throw new Error("Invalid destination coordinates.");
  }

  if (options.signal?.aborted) {
    throw new DOMException("Request aborted", "AbortError");
  }

  const city = location.name?.trim().toLowerCase();

  const places = mockPlaces[city];

  if (!places) {
    return [];
  }

  return [...places];
}
