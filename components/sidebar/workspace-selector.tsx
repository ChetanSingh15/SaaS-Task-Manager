"use client";

import { useWorkspaceId } from "@/hooks/use-workspace-id";
import { WorkspacesProps } from "@/utils/types";
import { useRouter } from "next/navigation";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { WorkspaceAvatar } from "../workspace/workspace-avatar";
import { Check, ChevronsUpDown } from "lucide-react";

export const WorkspaceSelector = ({workspaces}:{workspaces: WorkspacesProps[]}) => {
    const router = useRouter()
    const workspaceId = useWorkspaceId()
    const selectedWorkspace = workspaces.find((workspace) => workspace.workspaceId === workspaceId)
    const workspaceName = selectedWorkspace?.workspace.name || "Workspace"
    return <>
        <SidebarMenu>
            <SidebarMenuItem className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
                <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <SidebarMenuButton size="lg" aria-label={`Switch workspace: ${workspaceName}`} className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground group-data-[collapsible=icon]:justify-center">
                                <WorkspaceAvatar name={workspaceName} />
                                <div className="truncate font-semibold text-muted-foreground group-data-[collapsible=icon]:hidden">
                                    {workspaceName}
                                </div>
                                <ChevronsUpDown className="ml-auto group-data-[collapsible=icon]:hidden" />
                            </SidebarMenuButton>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-[--radix-dropdown-menu-trigger-width] min-w-48">
                            {
                                workspaces.map((workspace) => (
                                    <DropdownMenuItem key={workspace.id} onSelect={() => router.push(`/workspace/${workspace.workspaceId}`)}>
                                        <div className="flex min-w-0 items-center gap-2">
                                            <WorkspaceAvatar
                                                name={workspace.workspace?.name as string} 
                                            />

                                            <span className="truncate">{workspace.workspace.name}</span>
                                        </div>
                                        {
                                            workspace.workspaceId === workspaceId && (<Check className="ml-auto"/>)
                                        }
                                    </DropdownMenuItem>
                                ))
                            }
                        </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    </>
}
