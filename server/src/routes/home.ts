import { Response, Request, Router } from "express";
import { prisma } from "../config/prisma";


const router = Router();

const getLatestNewsByCategory = (category: string) => {
    return prisma.news.findMany({
        where: {
            category: { equals: category, mode: "insensitive" },
            status: { status: "active" },
        },
        orderBy: { addedTime: "desc" },
        take: 2,
        select: {
            id: true,
            title: true,
            description: true,
            imageId: true,
            addedTime: true,
            image: {
                select: {path: true}
            }
        }
    });           
}

router.get("/news", async (req: Request, res: Response) => {
   try{
      const [news, student, sports, society] = await Promise.all([
        getLatestNewsByCategory("general"),
        getLatestNewsByCategory("students"),
        getLatestNewsByCategory("sports"),
        getLatestNewsByCategory("societies")
      ]);
        res.status(200).json({ news, student, sports, society }); 
   }catch(error){
      console.error("Failed to Fetch General News:", error);   
      res.status(500).json({ error: "Failed to fetch general news" });
   }
});

export default router;
