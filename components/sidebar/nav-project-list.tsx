"use client"

import type { Project } from "@/lib/generated/prisma";
import type { WorkspaceMembersProps } from "@/utils/types";
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { CreateProjectForm } from "../project/create-project-form";

export const NavProjects = ({projects, workspaceMembers, currentUserId}:{
    projects: Pick<Project, "id" | "name" | "workspaceId">[];
    workspaceMembers: WorkspaceMembersProps[];
    currentUserId: string;
}) => {
    const pathname = usePathname()
    const membership = workspaceMembers?.find(member => member.userId === currentUserId)
    return <>
        <SidebarGroup className="group-data-[collapsible=icon]:hidden"> 
            <SidebarGroupLabel className="flex justify-between">
                <span className="text-sm font-semibold text-muted-foreground uppercase">
                    Projects
                </span>
                {membership && membership.acessLevel !== "VIEWER" && (
                    <CreateProjectForm workspaceMembers={workspaceMembers} currentUserId={currentUserId} />
                )}
            </SidebarGroupLabel>
            <SidebarMenu>
                {
                    projects.map((project) => {
                        const href=`/workspace/${project.workspaceId}/projects/${project.id}`
                       return (<SidebarMenuItem key={project?.id}>
                        <SidebarMenuButton asChild isActive={pathname === href}>
                            <Link href={href}>
                                <span>{project.name}</span>
                            </Link>
                        </SidebarMenuButton>
                        </SidebarMenuItem>
                    )})
                }
            </SidebarMenu>
        </SidebarGroup>
    </>
}
