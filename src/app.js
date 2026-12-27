
import express from "express";
import productRoutes from "./modules/products/product.routes.js";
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

//product  api
app.use("/api/products", productRoutes);


export default app;
