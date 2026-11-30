import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { generateItinerary } from "./controllers/aiController.js";

dotenv.config({ path: "server/.env" });

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Travel Journey API is running!",
  });
});

app.post("/api/ai/generate-itinerary", generateItinerary);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
