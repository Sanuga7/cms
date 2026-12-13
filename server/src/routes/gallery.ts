import { Response, Request, Router } from "express";
import { prisma } from "../config/prisma";

const router = Router();

router.get("/getGallery", async (req: Request, res: Response) => {
    try{
        const [categories, galleryAlbums] = await Promise.all([
        prisma.galleryCategory.findMany({
            select: {
                id: true,
                name: true,
            }
        }),
        prisma.galleryAlbum.findMany({
            where: { statusId: { equals: 1 } },
            select: {
                id:  true,
                title: true,
                albumDate: true,
                platform: true,
                externalUrl: true,
                imageId: true,
                image: {
                    select: { path: true }
                },
                categoryId: true,
                category: {
                    select: { name: true }
                },
                statusId: true,
                status: {
                    select: { status: true }
                }
            }
        })
        ]);
        res.status(200).json({ categories, galleryAlbums });
    }catch(error){
        console.error("Failed to Fetch Gallery:", error);
        res.status(500).json({ error: "Failed to Fetch Gallery" });
    }
})

export default router;