
import { getUserWorkspaces } from '@/app/data/workspace/get-user-workspaces';
import { Navbar } from '@/components/navbar';
import { AppSidebarContainer, AppSidebarDataProps } from '@/components/sidebar/app-sidebar-container';
import { SidebarProvider } from '@/components/ui/sidebar';
import { notFound, redirect } from 'next/navigation';
import React from 'react'

interface Props {
    children: React.ReactNode;
    params: Promise<{workspaceId: string}>;
}

const WorkspaceIdLayout = async ({children,params}: Props) => {
    const {data} = await getUserWorkspaces();
    
    const {workspaceId} = await params;
    

    if(data?.onboardingCompleted && data.workspaces.length === 0){
        redirect("/create-workspace");
    }else if(!data?.onboardingCompleted) {
        redirect("/onboarding");
    }
    const workspace = data.workspaces.find(membership => membership.workspaceId === workspaceId);
    if (!workspace) notFound();

    return (
        <SidebarProvider className="h-svh bg-background">
            <AppSidebarContainer data={data as unknown as AppSidebarDataProps} workspaceId={workspaceId} />
            <div className="flex min-w-0 flex-1 flex-col">
                <Navbar
                    workspaceName={workspace.workspace.name}
                    name={data.name}
                    email={data.email}
                    image={data.image}
                />
                <main className="min-h-0 flex-1 overflow-auto px-4 py-5 md:px-6">
                    {children}
                </main>
            </div>
        </SidebarProvider>
    );
}

export default WorkspaceIdLayout
