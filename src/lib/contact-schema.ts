import { z } from "zod";

export const contactSchema = z.object({
  trap: z.string().max(200).optional(),
  name: z.string().trim().min(1, "Please enter your name").max(200),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please write a message").max(5000),
});
