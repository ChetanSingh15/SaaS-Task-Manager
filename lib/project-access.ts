import "server-only";
import { db } from "@/lib/db";
import { userRequired } from "@/app/data/user/is-User-Authenticated";

export function getProjectMembers(workspaceId: string, projectId: string) {
  return db.workspaceMember.findMany({
    where: {
      workspaceId,
      OR: [
        { acessLevel: "OWNER" },
        { projectAccess: { some: { projectId, hasAccess: true } } },
      ],
    },
    include: { user: { select: { id: true, name: true, image: true } } },
    orderBy: [{ acessLevel: "asc" }, { user: { name: "asc" } }],
  });
}

export async function requireProjectAccess(projectId: string, workspaceId?: string, write = false) {
  const { user } = await userRequired();
  if (!user?.id) throw new Error("Authentication required");
  if (typeof projectId !== "string" || !projectId || (workspaceId !== undefined && typeof workspaceId !== "string")) {
    throw new Error("Project not found");
  }
  const member = await db.workspaceMember.findFirst({
    where: {
      userId: user.id,
      workspaceId,
      workspace: { projects: { some: { id: projectId } } },
      OR: [
        { acessLevel: "OWNER" },
        { projectAccess: { some: { projectId, hasAccess: true } } },
      ],
    },
  });
  if (!member) throw new Error("Unauthorized project access");
  if (write && member.acessLevel === "VIEWER") throw new Error("Viewers cannot modify projects");
  return { user, member, project: { id: projectId, workspaceId: member.workspaceId } };
}
