import type { Project } from "@/lib/generated/prisma";
import type { WorkspaceMembersProps } from "@/utils/types";
import { AppSidebarDataProps } from "./app-sidebar-container"
import { Sidebar, SidebarContent, SidebarGroupLabel, SidebarHeader } from "../ui/sidebar";
import { Avatar, AvatarImage } from "../ui/avatar";
import { CreateWorkspaceLink } from "./create-workspace-link";
import { WorkspaceSelector } from "./workspace-selector";
import { NavMain } from "./nav-main";
import { NavProjects } from "./nav-project-list";


export const AppSidebar = async (
    {data,
    projects,
    workspaceMembers,
    }: {
    data: AppSidebarDataProps;
    projects: Pick<Project, "id" | "name" | "workspaceId">[];
    workspaceMembers: WorkspaceMembersProps[];
    }
) => {
    return <>
        <Sidebar collapsible="icon">
            <SidebarHeader className="gap-0 overflow-hidden p-0">
                <div className="flex h-16 shrink-0 items-center gap-2 border-b px-4 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
                    <Avatar className="size-8">
                        <AvatarImage src="/wrench.svg" alt="" />
                    </Avatar>
                    <span className="truncate text-lg font-semibold group-data-[collapsible=icon]:sr-only">NoviceTM</span>
                </div>

                <div className="space-y-1 p-2 group-data-[collapsible=icon]:px-0">
                    <div className="flex items-center justify-between group-data-[collapsible=icon]:justify-center">
                        <SidebarGroupLabel className="font-semibold uppercase group-data-[collapsible=icon]:hidden">
                            Workspace
                        </SidebarGroupLabel>

                        <CreateWorkspaceLink />
                    </div>
                    <WorkspaceSelector workspaces={data.workspaces} />
                </div>
            </SidebarHeader>
            
            <SidebarContent>
                <NavMain />
                <NavProjects
                projects={projects} 
                workspaceMembers={workspaceMembers}
                currentUserId={data.id}
                />
            </SidebarContent>
        </Sidebar>
    </>
}
