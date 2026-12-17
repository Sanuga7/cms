import { Response, Request, Router } from "express";
import { prisma } from "../config/prisma";


const router = Router();

router.get("/getSports", async (req: Request, res: Response) => {
    try{
        const sports = await prisma.sport.findMany({
            where: { statusId: { equals: 1 } },
            select: {
                id: true,
                title: true,
                description: true,
                mic: true,
                statusId: true,
                status: {
                    select: { status: true }
                },
                imageId: true,
                image: {
                    select: { path: true }
                },
                sportsAchievements: {
                    select: {
                        id: true,
                        achievement: true
                    }
                }
            }
        })
        res.status(200).send({ sports })
    }catch(error){
        console.error("Failed to Fetch Sports:", error);
        res.status(500).json({ error: "Failed to Fetch Sports" });
    }
})

export default router;