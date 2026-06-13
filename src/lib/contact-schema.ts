import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(20),
  email: z.string().trim().email("Enter a valid email").max(120),
  interest: z.enum(["study", "visit", "immigration", "other"]),
  message: z.string().trim().max(1000).optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const interestLabels: Record<ContactFormData["interest"], string> = {
  study: "Study Abroad",
  visit: "Visit Visa",
  immigration: "Immigration Consultancy",
  other: "Other",
};
