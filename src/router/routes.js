import { renderHomePage } from "../pages/home.js";
import { renderPlanPage } from "../pages/plan.js";
import { renderTripsPage } from "../pages/trips.js";
import { renderTripDetailsPage } from "../pages/tripDetails.js";
import { renderResultsPage } from "../pages/results.js";

export function createRoutes(tripStore) {
  return [
    {
      path: "/",
      title: "Welcome, Explorer!",
      subtitle: "Let’s plan your next adventure.",
      render: () => renderHomePage(),
    },
    {
      path: "/plan",
      title: "Plan Your Trip",
      subtitle: "Tell us what your ideal journey looks like.",
      render: () => renderPlanPage(),
    },
    {
      path: "/results",
      render: () => {
        const trips = tripStore.getState().trips;
        const latestTrip = trips[trips.length - 1];

        return renderResultsPage(latestTrip);
      },
    },
    {
      path: "/trips",
      render: () => renderTripsPage(tripStore.getState().trips),
    },
    {
      path: "/trips/:id",
      render: (params) => {
        const trip = tripStore.getTripById(params.id);

        return renderTripDetailsPage(trip);
      },
    },
  ];
}
