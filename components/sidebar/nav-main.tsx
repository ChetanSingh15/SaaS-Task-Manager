"use client";

import { useWorkspaceId } from "@/hooks/use-workspace-id";
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "../ui/sidebar";
import { CheckSquare, LayoutDashboard, Settings, Users } from "lucide-react";
import Link from "next/link";

export const NavMain = () => {
    const workspaceId = useWorkspaceId()
    const {setOpenMobile} = useSidebar()

    const items = [
    {
      label: "Home",
      href: `/workspace/${workspaceId}`,
      icon: LayoutDashboard,
      path: "home",
    },
    {
      label: "My Tasks",
      href: `/workspace/${workspaceId}/my-tasks`,
      icon: CheckSquare,
      path: "my-tasks",
    },

    {
      label: "Members",
      href: `/workspace/${workspaceId}/members`,
      icon: Users,
      path: "members",
    },
    {
      label: "Settings",
      href: `/workspace/${workspaceId}/settings`,
      icon: Settings,
      path: "settings",
    },
  ];
    return <>
        <SidebarGroup className="group-data-[collapsible=icon]:px-0">
            <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">
                Menu
            </SidebarGroupLabel>
            <SidebarMenu>
                {
                    items.map(el => (
                        <SidebarMenuItem key={el.label} className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
                            <SidebarMenuButton asChild tooltip={el.label}
                            className="group-data-[collapsible=icon]:justify-center"
                            >
                                <Link href={el.href} aria-label={el.label} onClick={() => setOpenMobile(false)}>
                                    <el.icon />
                                    <span className="group-data-[collapsible=icon]:hidden">{el.label}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))
                }
            </SidebarMenu>
        </SidebarGroup>
    </>
}
