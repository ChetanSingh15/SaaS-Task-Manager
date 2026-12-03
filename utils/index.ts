import type { TaskStatus } from "../lib/generated/prisma/client";

export const roleList = [
  "Designer",
  "Developer",
  "Founder",
  "Project Manager",
  "Product Manager",
  "QA Analyst",
  "Team Member",
  "Tester",
  "UX Designer",
  "Others",
];

export const industryTypesList = [
  "Consumer Goods",
  "Education",
  "Finance",
  "Government",
  "Healthcare",
  "Manufacturing",
  "Marketing",
  "Retail",
  "Technology",
  "Others",
];

export const taskStatusLabels: Record<TaskStatus, string> = {
  TODO: "To do",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed",
  BLOCKED: "Blocked",
  BACKLOG: "Backlog",
  IN_REVIEW: "In review",
};

export const taskStats = (Object.keys(taskStatusLabels) as TaskStatus[]).map(status => ({
  status,
  label: taskStatusLabels[status],
}));

export const taskStatusVariant = {
  BLOCKED: "#ef4444",
  TODO: "#6366f1",
  IN_PROGRESS: "#f59e0b",
  COMPLETED: "#10b981",
  BACKLOG: "#ec4899",
  IN_REVIEW: "#a855f7",
  default: "#6366f1",
} satisfies Record<TaskStatus | "default", string>;

