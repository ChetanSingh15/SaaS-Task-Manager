import { db } from "@/lib/db";
import { getProjectMembers, requireProjectAccess } from "@/lib/project-access";

export const getTaskById = async (
  taskId: string,
  workspaceId: string,
  projectId: string
) => {
  await requireProjectAccess(projectId, workspaceId);

  const [task, comments, members] = await Promise.all([
    db.task.findUnique({
      where: { id: taskId, projectId },
      include: {
        assignedTo: { select: { id: true, name: true, image: true } },
        attachments: true,
        project: true,
      },
    }),
    db.comment.findMany({
      where: { projectId },
      include: { user: { select: { id: true, name: true, image: true } } },
      orderBy: { createdAt: "desc" },
    }),
    getProjectMembers(workspaceId, projectId),
  ]);

  if (!task) throw new Error("Task not found");
  const project = {
    ...task.project,
    members,
  };

  return {
    task: { ...task, project },
    comments,
  };
};
