import { Response, Request, Router } from "express";
import { prisma } from "../config/prisma";


const router = Router();

router.get("/getNews", async (req: Request, res: Response) => {
    try{
        const [newsCategories, news] = await Promise.all([
            prisma.newsCategory.findMany({
                select: {
                    id: true,
                    name: true,
                }
            }),
            prisma.news.findMany({
                where: { statusId: { equals: 1 } },
                orderBy: { addedTime: "desc" },
                select: {
                    id: true,
                    title: true,
                    description: true,
                    imageId: true,
                    image: {
                        select: { path: true }
                    },
                    addedTime: true,
                    addedUser: true,
                    categoryId: true,
                    newsCategory: {
                        select: { name: true }
                    }
                }
            })
        ]);
        res.status(200).json({ newsCategories, news });
    }catch(error){
        console.error("Failed to Fetch News:", error);
        res.status(500).json({ error: "Failed to Fetch News" });
    }
});

router.get("/news/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid article ID" });
    }

    const article = await prisma.news.findFirst({
      where: { id, statusId: 1 },
      select: {
        id: true,
        title: true,
        description: true,
        addedTime: true,
        categoryId: true,
        newsCategory: { select: { name: true } },
        image: { select: { path: true } },
        admin: { select: { fname: true, lname: true } },
      },
    });

    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }

    res.status(200).json({ article });
  } catch (error) {
    console.error("Failed to Fetch Article:", error);
    res.status(500).json({ error: "Failed to Fetch Article" });
  }
});

export default router;