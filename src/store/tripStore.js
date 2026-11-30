import { createStore } from "./store.js";
import { getSavedTrips, saveTrips } from "../services/storageService.js";
import { createTrip } from "../models/tripModel.js";

const initialState = {
  trips: getSavedTrips(),
  isLoading: false,
  error: null,
};
const store = createStore(initialState);
store.subscribe((state) => {
  saveTrips(state.trips);
});

function addTrip(trip) {
  const newTrip = createTrip(trip);

  const { trips } = store.getState();

  store.setState({
    trips: [...trips, newTrip],
    error: null,
  });

  return newTrip;
}
function deleteTrip(id) {
  const { trips } = store.getState();

  store.setState({
    trips: trips.filter((trip) => trip.id !== id),
  });
}

function getTripById(id) {
  const { trips } = store.getState();

  return trips.find((trip) => trip.id === id) ?? null;
}

function setLoading(isLoading) {
  store.setState({ isLoading });
}

function setError(error) {
  store.setState({ error });
}

export const tripStore = {
  getState: store.getState,
  subscribe: store.subscribe,
  addTrip,
  deleteTrip,
  getTripById,
  setLoading,
  setError,
};
