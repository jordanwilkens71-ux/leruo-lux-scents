import { Router } from "express";
import { PrismaClient, Category } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

router.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    const where =
      category && Object.values(Category).includes(category as Category)
        ? { category: category as Category }
        : {};

    const products = await prisma.product.findMany({
      where,
      orderBy: { name: "asc" },
    });

    return res.json({ success: true, products });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
