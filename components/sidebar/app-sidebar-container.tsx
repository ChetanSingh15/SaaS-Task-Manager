import { getVisibleWorkspaceProjects, getWorkspaceProjectMembers } from "@/app/data/project/get-workspace-projects";
import { notFound } from "next/navigation";
import { $Enums, User } from "@/lib/generated/prisma";
import { AppSidebar } from "./app-sidebar";

export interface AppSidebarDataProps extends User {
  workspaces: {
    id: string;
    name: string;
    createdAt: Date;
    userId: string;
    workspaceId: string;
    acessLevel: $Enums.AccessLevel;
    workspace: {
      name: string;
    };
  }[];
}

export const AppSidebarContainer = async ({data,workspaceId}:{data: AppSidebarDataProps, workspaceId: string}) => {
    const membership = data.workspaces.find(member => member.workspaceId === workspaceId);
    if (!membership) notFound();
    const [projects, workspaceMembers] = await Promise.all([
      getVisibleWorkspaceProjects(membership),
      getWorkspaceProjectMembers(workspaceId),
    ]);

    return <AppSidebar
    data={data}
    projects={projects}
    workspaceMembers={workspaceMembers}
    />
}
