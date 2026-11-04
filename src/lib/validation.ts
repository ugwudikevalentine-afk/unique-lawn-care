import { z } from "zod";

export const estimateFormSchema = z.object({
  fullName: z
    .string()
    .min(2, "Please enter your full name")
    .max(100, "Name is too long"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),
  service: z
    .string()
    .min(1, "Please select a service"),
  address: z
    .string()
    .max(200, "Address is too long"),
  description: z
    .string()
    .max(2000, "Description is too long"),
  timeline: z
    .string(),
  referral: z
    .string(),
  honeypot: z
    .string()
    .max(0, ""),
});

export type EstimateFormValues = z.infer<typeof estimateFormSchema>;