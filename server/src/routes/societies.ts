import { Router } from "express";
import { prisma } from "../config/prisma";

const router = Router();

router.get("/getSocieties", async (req, res) => {
  try {

    const categoryId = req.query.categoryId ? Number(req.query.categoryId) : undefined;
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";

    const where = {
      statusId: 1,
      categoryId: categoryId && !isNaN(categoryId) ? { equals: categoryId } : undefined,
      OR: [
        { title: { contains: search, mode: "insensitive" as const } },
        { description: { contains: search, mode: "insensitive" as const } },
      ],
    }

    const [categories, societies] = await Promise.all([
      prisma.societyCategory.findMany({
        select: {
          id: true,
          name: true,
        },
      }),
      prisma.society.findMany({
        where: where,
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
