import { Response, Request, Router } from "express";
import { prisma } from "../config/prisma";

const router = Router();

router.get("/getGallery", async (req: Request, res: Response) => {
    try{

        const page = Math.max(1, Number(req.query.page) || 1);
        const limit  = Math.min(20, Math.max(1, Number(req.query.limit) || 6));
        const skip = (page - 1) * 6;

        const categoryId = req.query.categoryId ? Number(req.query.categoryId) : undefined;
        const search = typeof req.query.search === "string" ? req.query.search.trim() : ""; 

        const where = {
            statusId: 1,
            ...(categoryId && isNaN(categoryId) ? { categoryId } : {}),
            ...(search
                ? {
                    OR: [
                        { title: { contains: search, mode: "insensitive" as const }}
                    ],
                } : {}
            ), 
        };

        const [categories, galleryAlbums, total] = await Promise.all([
        prisma.galleryCategory.findMany({
            select: {
                id: true,
                name: true,
            }
        }),
        prisma.galleryAlbum.findMany({
            where: where,
            orderBy: { addedTime: "desc" },
            skip,
            take: limit,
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
        }),
        prisma.galleryAlbum.count({ where })
        ]);
        res.status(200).json({ 
            categories,
            galleryAlbums,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total/limit),
            } });
    }catch(error){
        console.error("Failed to Fetch Gallery:", error);
        res.status(500).json({ error: "Failed to Fetch Gallery" });
    }
})

export default router;