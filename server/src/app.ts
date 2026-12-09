
import express from "express";
import cors from "cors";

const app = express();

// Global middlewares
app.use(cors());
app.use(express.json());

// API routes
// app.use("/api", healthRoutes);

export default app;
