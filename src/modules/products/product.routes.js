
import { Router } from "express";
// import prisma from "../../config/prisma.js";
 import prisma from "../../../prisma/prisma.js";
const router = Router();

// Create product
router.post("/", async (req, res) => {
  try {
    const { name, price, quantity } = req.body;

    const product = await prisma.product.create({
      data: {
        name,
        price,
        quantity,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
});







// Get all products
router.get("/", async (req, res) => {
  try {
    const products = await prisma.product.findMany();

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
});


export default router;
