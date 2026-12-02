import {
  getVisibleWorkspaceProjects,
  getWorkspaceProjectMembers,
  visibleWorkspaceProjects,
} from "@/app/data/project/get-workspace-projects";
import { db } from "@/lib/db";
import { getUserWorkspaces } from "./get-user-workspaces";

export async function getWorkspaceOverview(workspaceId: string) {
  const { data } = await getUserWorkspaces();
  const membership = data?.workspaces.find(member => member.workspaceId === workspaceId);
  if (!membership) return null;

  const [projects, tasks] = await Promise.all([
    getVisibleWorkspaceProjects(membership),
    db.task.findMany({
      where: {
        assignedId: membership.userId,
        status: { not: "COMPLETED" },
        project: visibleWorkspaceProjects(membership),
      },
      select: {
        id: true,
        title: true,
        dueDate: true,
        project: { select: { id: true, name: true } },
      },
      orderBy: [{ dueDate: "asc" }, { id: "asc" }],
      take: 5,
    }),
  ]);

  const canCreateProject = membership.acessLevel !== "VIEWER";
  const workspaceMembers = projects.length === 0 && canCreateProject
    ? await getWorkspaceProjectMembers(workspaceId)
    : [];

  return { projects, tasks, canCreateProject, workspaceMembers, userId: membership.userId };
}
