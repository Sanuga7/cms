import { z } from "zod";
import { TheaterEventType } from "@prisma/client";


export const createBookingSchema = z.object({
    name: z.string().trim().min(6, "full name is required").max(150),
    email: z.string().trim().email("invalid email address").max(150),
    phone: z.string().trim().min(10, "phone number is required").max(10).regex(/^07[1245678][0-9]{7}$/, "invalid phone number"),
    details: z.string().trim().min(10, "Please provide event details"),
    date: z.coerce
    .date()
    .refine((d) => !isNaN(d.getTime()), "Invalid event date")
    .refine((d) => d >= new Date(new Date().setHours(0, 0, 0, 0)), {
      message: "Event date cannot be in the past",
    }),
    eventType: z.nativeEnum(TheaterEventType),
    
});

export type InquiryRequestBody = z.infer<typeof createBookingSchema>;