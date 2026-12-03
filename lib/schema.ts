import {z} from "zod";

export const userSchema = z.object({
    name: z.string()
        .min(2,"Name is required")
        .max(100,"Maximum is 100 characters"),
    about: z.string().optional(),
    country: z.string().min(1,"Select your country"),
    industryType: z.string().min(1,"Select your industry"),
    email: z.string().email("Invalid email address"),
    role: z.string().min(1,"Select your work role"),
    image: z.string().optional(),
})


export const workspaceSchema = z.object({
    name: z.string()
        .min(2,"Name is required")
        .max(100,"Maximum is 100 characters"),
    description: z.string().optional(),
})

export const projectSchema = z.object({
    name: z.string()
        .min(2,"Name is required")
        .max(100,"Maximum is 100 characters"),
    description: z.string().optional(),
    workspaceId: z.string(),
    memberAccess: z.array(z.string()).optional(),    
});

export const taskFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  assigneeId: z.string().optional(),
  status: z.enum([
    "TODO",
    "IN_PROGRESS",
    "COMPLETED",
    "BLOCKED",
    "BACKLOG",
    "IN_REVIEW",
  ]),
  dueDate: z.date(),
  startDate: z.date(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),
  attachments: z
    .array(
      z.object({
        name: z.string(),
        url: z.string(),
        type: z.enum(["IMAGE", "PDF"]),
      })
    )
    .optional(),
}).refine(data => data.dueDate >= data.startDate, { path: ["dueDate"], message: "Due date must be on or after the start date" });
