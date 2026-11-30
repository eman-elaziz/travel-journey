export function createTrip(trip) {
  return {
    ...trip,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
}

function getLocalDateString() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function validateTrip(trip) {
  const errors = {};

  if (!trip.destination) {
    errors.destination = "Please enter a destination.";
  }

  if (!trip.startDate) {
    errors.startDate = "Please select a start date.";
  } else if (trip.startDate < getLocalDateString()) {
    errors.startDate = "Start date cannot be in the past.";
  }

  if (!trip.endDate) {
    errors.endDate = "Please select an end date.";
  } else if (trip.startDate && trip.endDate <= trip.startDate) {
    errors.endDate = "End date must be after the start date.";
  }

  if (
    !Number.isInteger(trip.travelers) ||
    trip.travelers < 1 ||
    trip.travelers > 20
  ) {
    errors.travelers = "Enter a whole number between 1 and 20.";
  }

  if (!Number.isFinite(trip.budget.amount) || trip.budget.amount <= 0) {
    errors.budget = "Budget must be greater than zero.";
  }

  if (trip.interests.length === 0) {
    errors.interests = "Choose at least one interest.";
  }

  return errors;
}
