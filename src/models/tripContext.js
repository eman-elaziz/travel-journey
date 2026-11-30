export function createTripContext(trip, weather = [], places = []) {
  return {
    trip: {
      destination: trip.destination,
      startDate: trip.startDate,
      endDate: trip.endDate,
      travelers: trip.travelers,
      budget: trip.budget,
      interests: trip.interests,
      preferences: trip.preferences,
      notes: trip.notes,
    },

    weather: weather.map((day) => ({
      date: day.date,
      weatherCode: day.weatherCode,
      maxTemperature: day.maxTemperature,
      minTemperature: day.minTemperature,
      precipitationProbability: day.precipitationProbability,
    })),

    places: places.map((place) => ({
      name: place.name,
      category: place.category,
      address: place.address,
      latitude: place.latitude,
      longitude: place.longitude,
    })),
  };
}
