import "dotenv/config";
import express from "express";
import cors from "cors";
import { errorHandler } from "./middleware/error.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Developer Assistant API is running!",
    timestamp: new Date().toISOString(),
  });
});

app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
