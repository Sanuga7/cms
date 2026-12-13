import { Response, Request, Router } from "express";
import { prisma } from "../config/prisma";
import { validateBody } from "../middleware/validate";
import { createBookingSchema, InquiryRequestBody } from "../schemas/booking.schema";


const router = Router();

router.get("/getEvents", async (req: Request, res: Response) => {
    try{
        const events = await prisma.theaterEvents.findMany({
            where: { 
                statusId: { equals: 1} 
            },
            select: {
                id: true,
                title: true,
                date: true,
                categoryId: true,
                category: {
                    select: { name: true }
                },
                organisedBy: true,
                eventFrom: true,
                eventTo: true,
            }
        }) 
        res.json(events);
    }catch(error){
        console.error("Failed to Fetch Theater Events:", error);
        res.status(500).json({ error: "Failed to Fetch Theater Events" });
    }
});


router.post("/sendInquiry", validateBody(createBookingSchema), async (req: Request, res: Response) => {
    try{
        const { name, email, phone, details, date, eventType }: InquiryRequestBody = req.body;
        const inquiry = await prisma.theaterBooking.create({
            data: {
                name: name,
                email: email,
                phone: phone,
                message: details,
                eventDate: date,
                eventType: eventType,
                statusId: 3
            },
            select: {
                id: true,
                name: true,
                eventDate: true,
                eventType: true,
            },
        });
        res.status(201).json({ message: "Inquiry sent successfully", inquiry });
    }catch(error){
        console.error("Failed to Send Inquiry:", error);
        res.status(500).json({ error: "Failed to Send Inquiry" });
    }
});

export default router;