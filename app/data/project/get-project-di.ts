import { db } from "@/lib/db";
import { requireProjectAccess } from "@/lib/project-access";

export const getProjectById = async (projectId: string) => {
  await requireProjectAccess(projectId);

  const tasks = await db.task.findMany({
    where: {
      projectId,
    },
    include: {
      assignedTo: {
        select: { id: true, name: true, email: true, image: true },
      },
      project: { select: { id: true, name: true, workspaceId: true } },
      attachments: true,
    },
  });

  return { tasks };
};
