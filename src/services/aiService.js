const API_URL = "http://localhost:3000";

export async function generateItinerary(tripContext) {
  const response = await fetch(`${API_URL}/api/ai/generate-itinerary`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ tripContext }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to generate itinerary.");
  }

  return data;
}
