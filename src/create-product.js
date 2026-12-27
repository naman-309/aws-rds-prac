
import "dotenv/config";
// import prisma from "./config/prisma.js";
 import prisma from "../prisma/prisma.js";
async function main() {
  const product = await prisma.product.create({
    data: {
      name: "Laptop",
      price: 50000,
      quantity: 10,
    },
  });

  console.log("Product created:", product);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
