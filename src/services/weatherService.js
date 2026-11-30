const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

const weatherCache = new Map();

function getCachedData(key) {
  const cached = weatherCache.get(key);

  if (!cached) return null;

  if (Date.now() > cached.expiry) {
    weatherCache.delete(key);
    return null;
  }

  return cached.data;
}

function setCachedData(key, data) {
  weatherCache.set(key, {
    data,
    expiry: Date.now() + CACHE_DURATION,
  });
}

export async function geocodeCity(city, options = {}) {
  if (!city?.trim()) {
    throw new Error("Please enter a city name.");
  }
  const cacheKey = `geocode:${city.trim().toLowerCase()}`;

  const cachedLocation = getCachedData(cacheKey);

  if (cachedLocation) {
    return cachedLocation;
  }
  const params = new URLSearchParams({
    name: city.trim(),
    count: "1",
    language: "en",
    format: "json",
  });

  const response = await fetch(`${GEOCODING_URL}?${params.toString()}`, {
    signal: options.signal,
  });

  if (!response.ok) {
    throw new Error("Failed to find the destination.");
  }

  const data = await response.json();

  if (!data.results?.length) {
    throw new Error("Destination not found.");
  }

  const result = data.results[0];

  const location = {
    name: result.name,
    country: result.country,
    latitude: result.latitude,
    longitude: result.longitude,
    timezone: result.timezone,
  };

  setCachedData(cacheKey, location);

  return location;
}

export async function getWeather(location, options = {}) {
  if (
    !Number.isFinite(location?.latitude) ||
    !Number.isFinite(location?.longitude)
  ) {
    throw new Error("Invalid destination coordinates.");
  }

  const cacheKey = `weather:${location.latitude}:${location.longitude}`;

  const cachedWeather = getCachedData(cacheKey);

  if (cachedWeather) {
    return cachedWeather;
  }

  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "precipitation_probability_max",
    ].join(","),
    forecast_days: "16",
    timezone: "auto",
  });

  const response = await fetch(`${WEATHER_URL}?${params.toString()}`, {
    signal: options.signal,
  });

  if (!response.ok) {
    throw new Error("Failed to fetch weather data.");
  }

  const data = await response.json();

  const daily = data.daily;

  if (
    !daily?.time ||
    !daily.weather_code ||
    !daily.temperature_2m_max ||
    !daily.temperature_2m_min ||
    !daily.precipitation_probability_max
  ) {
    throw new Error("Weather data is unavailable.");
  }

  const weatherResult = daily.time.map((date, index) => ({
    date,
    weatherCode: daily.weather_code[index],
    maxTemperature: daily.temperature_2m_max[index],
    minTemperature: daily.temperature_2m_min[index],
    precipitationProbability: daily.precipitation_probability_max[index],
  }));

  setCachedData(cacheKey, weatherResult);

  return weatherResult;
}
