import React from 'react'
import { CreateworkspaceForm } from '@/components/workspace/create-workspace-form'
import { getUserWorkspaces } from '@/app/data/workspace/get-user-workspaces'
import { redirect } from 'next/navigation'

const page = async ({ searchParams }: { searchParams: Promise<{ returnTo?: string | string[] }> }) => {
    const {data} = await getUserWorkspaces()

    if(!data?.onboardingCompleted) redirect("/onboarding");

    const { returnTo } = await searchParams;
    let cancelHref = data.workspaces.length ? "/workspace" : "/";
    if (typeof returnTo === "string" && returnTo.startsWith("/workspace/")) {
      const returnUrl = new URL(returnTo, "http://workspace.local");
      const [, section, workspaceId] = returnUrl.pathname.split("/");
      if (section === "workspace" && data.workspaces.some(membership => membership.workspaceId === workspaceId)) {
        cancelHref = returnUrl.pathname + returnUrl.search;
      }
    }

    return (
    <div>
        <CreateworkspaceForm cancelHref={cancelHref} />
    </div>
  )
}

export default page
