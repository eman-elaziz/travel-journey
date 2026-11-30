const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/interactions";

const GEMINI_MODEL = "gemini-3.5-flash-lite";

// Wait helper
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Retry temporary server errors
async function fetchGeminiWithRetry(url, options, maxRetries = 3) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const response = await fetch(url, options);

    if (response.ok) {
      return response;
    }

    if (response.status !== 503 || attempt === maxRetries) {
      return response;
    }

    const delay = 1000 * 2 ** attempt;

    console.log(
      `Gemini temporarily unavailable. Retrying in ${delay / 1000}s...`,
    );

    await sleep(delay);
  }
}

// Itinerary JSON schema
const itinerarySchema = {
  type: "object",
  properties: {
    tripTitle: {
      type: "string",
    },
    summary: {
      type: "string",
    },
    days: {
      type: "array",
      items: {
        type: "object",
        properties: {
          date: { type: "string" },
          dayTitle: { type: "string" },
          morning: { type: "string" },
          afternoon: { type: "string" },
          evening: { type: "string" },
          dailyEstimatedCost: { type: "number" },
        },
        required: [
          "date",
          "dayTitle",
          "morning",
          "afternoon",
          "evening",
          "dailyEstimatedCost",
        ],
      },
    },
    packingList: {
      type: "array",
      items: {
        type: "string",
      },
    },
    tips: {
      type: "array",
      items: {
        type: "string",
      },
    },
  },
  required: ["tripTitle", "summary", "days", "packingList", "tips"],
};

// Extract generated text from Interactions API response
function extractOutputText(data) {
  return (data.steps || [])
    .filter((step) => step.type === "model_output")
    .flatMap((step) => step.content || [])
    .filter((item) => item.type === "text")
    .map((item) => item.text)
    .join("\n");
}

// Validate generated itinerary
function validateItinerary(itinerary) {
  if (
    !itinerary.tripTitle ||
    !itinerary.summary ||
    !Array.isArray(itinerary.days) ||
    itinerary.days.length === 0 ||
    !Array.isArray(itinerary.packingList) ||
    !Array.isArray(itinerary.tips)
  ) {
    throw new Error("Invalid itinerary structure.");
  }

  const validDays = itinerary.days.every((day) => {
    return (
      day.date &&
      day.dayTitle &&
      day.morning &&
      day.afternoon &&
      day.evening &&
      typeof day.dailyEstimatedCost === "number"
    );
  });

  if (!validDays) {
    throw new Error("Invalid itinerary day data.");
  }

  return true;
}

// Generate AI itinerary
export async function generateItinerary(req, res) {
  try {
    const { tripContext } = req.body;

    // Validate trip context
    if (!tripContext?.trip?.destination) {
      return res.status(400).json({
        success: false,
        message: "Trip destination is required.",
      });
    }

    // Check API key
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is missing.");
    }

    const prompt = `
      You are a professional travel planner.

      Create a personalized travel itinerary using the
      following trip context:

      ${JSON.stringify(tripContext)}

      Requirements:

      1. Create one itinerary day for every date from
         startDate to endDate, including both dates.

      2. Use the provided places when relevant.
         Do not invent places as if they were provided.

      3. Consider the traveler's interests, budget,
         number of travelers, and preferences.

      4. Consider the provided weather data when planning
         indoor and outdoor activities.

      5. Divide every day into:
         - Morning
         - Afternoon
         - Evening

      6. Make activities realistic and suitable for
         the destination.

      7. Daily estimated costs must be approximate
         planning estimates, not live prices.

      8. Use the currency specified in the trip budget.

      9. Do not invent weather information or claim
         live availability.

      10. Write the itinerary in clear, friendly English.

      Return only valid JSON matching the provided schema.
    `;

    // Call Gemini Interactions API
    const response = await fetchGeminiWithRetry(GEMINI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        model: GEMINI_MODEL,
        input: prompt,
        store: false,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: itinerarySchema,
        },
      }),
    });

    const result = await response.json();

    // Handle API errors
    if (!response.ok) {
      console.error("Gemini API Error:", result);

      return res.status(response.status).json({
        success: false,
        message:
          result.error?.message || "Gemini failed to generate the itinerary.",
      });
    }

    // Check interaction status
    if (result.status !== "completed") {
      throw new Error(`Gemini interaction status: ${result.status}`);
    }

    // Extract AI output
    const generatedText = extractOutputText(result);

    if (!generatedText) {
      throw new Error("Gemini returned an empty response.");
    }

    // Parse generated JSON
    const itinerary = JSON.parse(generatedText);

    // Validate result
    validateItinerary(itinerary);

    console.log("AI itinerary generated successfully.");

    // Return itinerary to frontend
    return res.json({
      success: true,
      message: "Itinerary generated successfully.",
      data: itinerary,
    });
  } catch (error) {
    console.error("AI Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to generate itinerary.",
    });
  }
}
