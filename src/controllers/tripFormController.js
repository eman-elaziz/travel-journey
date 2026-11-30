import { validateTrip } from "../models/tripModel.js";

function setDateLimits() {
  const startDateInput = document.querySelector("#start-date");
  const endDateInput = document.querySelector("#end-date");

  if (!startDateInput || !endDateInput) return;

  const today = getLocalDateString();

  startDateInput.min = today;
  endDateInput.min = startDateInput.value || today;
}

function getTripFormData(form) {
  const formData = new FormData(form);

  return {
    destination: formData.get("destination").trim(),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate"),
    travelers: Number(formData.get("travelers")),
    budget: {
      amount: Number(formData.get("budget")),
      currency: formData.get("currency"),
    },
    interests: formData.getAll("interests"),
    preferences: {
      hotelRating: formData.get("hotelRating"),
      flightClass: formData.get("flightClass"),
      weather: formData.get("weather"),
      pace: formData.get("pace"),
    },
    notes: formData.get("notes").trim(),
  };
}

function displayErrors(form, errors) {
  form.querySelectorAll("[data-error-for]").forEach((element) => {
    element.textContent = "";
  });

  Object.entries(errors).forEach(([field, message]) => {
    const errorElement = form.querySelector(`[data-error-for="${field}"]`);

    if (errorElement) {
      errorElement.textContent = message;
    }
  });
}

export function initializeTripForm(tripStore) {
  document.addEventListener("focusin", (event) => {
    if (event.target.matches("#start-date")) {
      setDateLimits();
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.matches("#start-date")) {
      setDateLimits();
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target.id !== "trip-form") return;

    event.preventDefault();

    const form = event.target;
    const trip = getTripFormData(form);
    const errors = validateTrip(trip);

    displayErrors(form, errors);

    const status = form.querySelector("#form-status");

    if (Object.keys(errors).length > 0) {
      status.textContent = "Please correct the errors above.";
      return;
    }

    const savedTrip = tripStore.addTrip(trip);

    console.log("Saved trip:", savedTrip);

    status.textContent = "Your trip has been saved successfully!";
  });
}
