import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import errorMiddleware from "./middleware/error.middleware.js";
import notFoundMiddleware from "./middleware/notFound.middleware.js";

const app = express();

// Security
app.use(helmet());

// CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

// Logging
app.use(morgan("dev"));

// Body parsing
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TrendZ API is running successfully",
    environment: process.env.NODE_ENV,
  });
});

// Test error handling
app.get("/api/v1/test-error", (req, res, next) => {
  next(new Error("Testing global error handling"));
});

// 404 handler
app.use(notFoundMiddleware);

// Global error handler - must be last
app.use(errorMiddleware);

export default app;