"use server";

import { TaskFormValues } from "@/components/task/create-task-dialog";
import { taskFormSchema } from "@/lib/schema";
import { db } from "@/lib/db";
import { TaskStatus } from "@/lib/generated/prisma";
import { requireProjectAccess } from "@/lib/project-access";
import { revalidatePath } from "next/cache";

export const createNewTask = async (
  data: TaskFormValues,
  projectId: string,
  workspaceId: string
) => {
  const { user } = await requireProjectAccess(projectId, workspaceId, true);

  const validatedData = taskFormSchema.parse(data);
  if (validatedData.assigneeId) {
    const assignee = await db.workspaceMember.findUnique({ where: { userId_workspaceId: { userId: validatedData.assigneeId, workspaceId } }, include: { projectAccess: { where: { projectId, hasAccess: true } } } });
    if (!assignee || (assignee.acessLevel !== "OWNER" && !assignee.projectAccess.length)) throw new Error("Invalid assignee");
  }

  const lastTask = await db.task.findFirst({ where: { projectId, status: validatedData.status }, orderBy: { position: "desc" } });

  const position = lastTask ? lastTask.position + 1000 : 1000;

  const task = await db.task.create({
    data: {
      title: validatedData.title,
      description: validatedData.description,
      startDate: new Date(validatedData.startDate),
      dueDate: new Date(validatedData.dueDate),
      projectId,
      assignedId : validatedData.assigneeId || null,
      status: validatedData.status,
      priority: validatedData.priority,
      position,
    },
    include: {
      project: true,
    },
  });

  if (validatedData.attachments && validatedData?.attachments.length > 0) {
    await db.file.createMany({
      data: validatedData.attachments.map((file) => ({
        ...file,
        taskId: task.id,
      })),
    });
  }

  await db.activity.create({
    data: {
      type: "TASK_CREATED",
      description: `created task "${validatedData.title}"`,
      projectId,
      userId: user?.id as string,
    },
  });

  return { success: true };
};

export const updateTaskPosition = async (
  taskId: string,
  newPosition: number,
  status: TaskStatus
) => {
  const existing = await db.task.findUnique({ where: { id: taskId }, select: { projectId: true } });
  if (!existing) throw new Error("Task not found");
  await requireProjectAccess(existing.projectId, undefined, true);
  if (!Number.isInteger(newPosition) || !Object.values(TaskStatus).includes(status)) throw new Error("Invalid position or status");

  const task = await db.task.update({
    where: { id: taskId },
    data: { position: newPosition, status },
  });

  return task;
};

export const updateTask = async (
  taskId: string,
  data: TaskFormValues,
  projectId: string,
  workspaceId: string
) => {
  const { user } = await requireProjectAccess(projectId, workspaceId, true);

  const validatedData = taskFormSchema.parse(data);
  if (validatedData.assigneeId) {
    const assignee = await db.workspaceMember.findUnique({ where: { userId_workspaceId: { userId: validatedData.assigneeId, workspaceId } }, include: { projectAccess: { where: { projectId, hasAccess: true } } } });
    if (!assignee || (assignee.acessLevel !== "OWNER" && !assignee.projectAccess.length)) throw new Error("Invalid assignee");
  }

  await db.task.update({
    where: { id: taskId, projectId },
    data: {
      title: validatedData.title,
      description: validatedData.description,
      startDate: new Date(validatedData.startDate),
      dueDate: new Date(validatedData.dueDate),
      assignedId : validatedData.assigneeId || null,
      status: validatedData.status,
      priority: validatedData.priority,
    },
  });

  await db.activity.create({
    data: {
      type: "TASK_UPDATED",
      description: `updated task "${validatedData.title}"`,
      projectId,
      userId: user?.id as string,
    },
  });

  return { success: true };
};

export const deleteTask = async (taskId: string) => {
  const task = await db.task.findUnique({ where: { id: taskId }, select: { id: true, projectId: true } });
  if (!task) throw new Error("Task not found");
  const { project } = await requireProjectAccess(task.projectId, undefined, true);
  await db.task.delete({ where: { id: taskId, projectId: project.id } });
  revalidatePath(`/workspace/${project.workspaceId}/projects/${project.id}`);
  return { success: true };
};
