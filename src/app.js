
import express from "express";

const app = express();

// Middleware to read JSON request bodies
app.use(express.json());

// Health check API
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Inventory API is running",
  });
});

export default app;
