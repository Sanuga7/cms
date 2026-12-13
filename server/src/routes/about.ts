import { Response, Request, Router } from "express";
import { prisma } from "../config/prisma";

const router = Router();

router.get("/principal", async (req: Request, res: Response) => {
    try{
        const principal = await prisma.administration.findFirst({
            where: { roleId: 1},
            select: {
                id: true,
                name: true,
                year: true,
                pathId: true,
                path: {
                    select: { path: true }
                }
            }
        });
        res.status(200).json({ principal });
    }catch(error){
        console.error("Failed to Fetch Principal:", error);
        res.status(500).json({ error: "Failed to fetch principal" });
    }
});

router.get("/prefects", async (req: Request, res: Response) => {
    try{
        const prefects = await prisma.administration.findMany({
            where: { roleId: { in: [2,3]}},
            select: {
                id: true,
                name: true,
                pathId: true,
                path: {
                    select: { path: true }
                },
                roleId:true,
                category: {
                    select: { name: true }
                }
            }
        });
        
        const formattedPrefects = prefects.map((p) => ({
            id: p.id,
            name: p.name,
            pathId: p.pathId,
            path: p.path.path,
            roleId: p.roleId,
            role: p.category.name,
            }));

        res.status(200).json(formattedPrefects);

    }catch(error){
        console.error("Failed to Fetch Prefects:", error);
        res.status(500).json({ error: "Failed to fetch Prefects" });
    }
});

router.get("/committee", async (req: Request, res: Response) => {
    try{
        const committee = await prisma.administration.findMany({
            where: { roleId: { in: [4,5,6,7]}},
            select: {
                id: true,
                name: true,
                pathId: true,
                path: {
                    select: { path: true }
                },
                roleId: true,
                category: {
                    select: { name: true}
                }
            }
        });

        const formattedCommittee = committee.map((c) => ({
            id: c.id,
            name: c.name,
            path: c.path.path,
            pathId: c.pathId,
            roleId: c.roleId,
            role: c.category.name,
        }))
        res.status(200).json(formattedCommittee);
    }catch(error){
        console.error("Failed to Fetch Committee:", error);
        res.status(500).json({ error: "Failed to fetch committee" });
    }
});

export default router;