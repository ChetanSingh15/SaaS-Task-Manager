import { db } from "@/lib/db";
import type { Prisma, WorkspaceMember } from "@/lib/generated/prisma";
import { cache } from "react";

type WorkspaceMembership = Pick<WorkspaceMember, "id" | "workspaceId" | "acessLevel">;

export function visibleWorkspaceProjects({ id, workspaceId, acessLevel }: WorkspaceMembership): Prisma.ProjectWhereInput {
    return acessLevel === "OWNER"
        ? { workspaceId }
        : { workspaceId, projectAccess: { some: { hasAccess: true, workspaceMemberId: id } } };
}

export const getVisibleWorkspaceProjects = cache(async (membership: WorkspaceMembership) =>
    db.project.findMany({
        where: visibleWorkspaceProjects(membership),
        select: { name: true, id: true, workspaceId: true, description: true },
        orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    }),
);

export const getWorkspaceProjectMembers = cache(async (workspaceId: string) =>
    db.workspaceMember.findMany({
        where: { workspaceId },
        select: { userId: true, acessLevel: true, user: { select: { name: true } } },
    }),
);
