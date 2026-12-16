import { z } from "zod";

export const loginSchema = z.object({
  name: z.string().trim().min(2, "Full name must be at least 2 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid campus email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["student", "faculty"]),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const createDriveSchema = z.object({
  company: z.string().trim().min(2, "Company name is required"),
  role: z.string().trim().min(2, "Job role is required"),
  packageLpa: z
    .number({ error: "Enter a valid package" })
    .min(1, "Package must be at least 1 LPA")
    .max(100, "Package cannot exceed 100 LPA"),
  minCgpa: z
    .number({ error: "Enter a valid CGPA" })
    .min(0, "CGPA cannot be negative")
    .max(10, "CGPA cannot exceed 10"),
  driveDate: z.string().min(1, "Drive date is required"),
  venue: z.string().trim().min(3, "Venue is required"),
  monitorId: z.string(),
  monitorNotes: z.string().trim().max(200, "Keep notes under 200 characters"),
});

export type CreateDriveFormValues = z.infer<typeof createDriveSchema>;

export const postUpdateSchema = z.object({
  title: z
    .string()
    .trim()
    .min(4, "Headline must be at least 4 characters")
    .max(100, "Headline cannot exceed 100 characters"),
  category: z.enum(["Drive Alert", "Result", "Schedule", "General"]),
  driveId: z.string(),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(500, "Message cannot exceed 500 characters"),
});

export type PostUpdateFormValues = z.infer<typeof postUpdateSchema>;
