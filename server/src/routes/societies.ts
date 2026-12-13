import { Router } from "express";
import { prisma } from "../config/prisma";

const router = Router();

router.get("/getSocieties", async (req, res) => {
  try {
    const [categories, societies] = await Promise.all([
      prisma.societyCategory.findMany({
        select: {
          id: true,
          name: true,
        },
      }),
      prisma.society.findMany({
        where: { statusId: { equals: 1 } },
        select: {
          id: true,
          title: true,
          description: true,
          imageId: true,
          image: {
            select: { path: true },
          },
          mic: true,
          categoryId: true,
          category: {
            select: { name: true },
          },
          statusId: true,
          status: {
            select: { status: true },
          },
          societyFocusAreas: {
              select: {
                  id: true,
                  focusArea: true,
              }
         }
        },
      }),
    ]);
    res.status(200).json({ categories, societies });
  } catch (error) {
    console.error("Failed to Fetch Societies:", error);
    res.status(500).json({ error: "Failed to Fetch Societies" });
  }
});

export default router;
