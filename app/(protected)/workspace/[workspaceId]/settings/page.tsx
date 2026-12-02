
import { getWorkspaceById } from "@/app/data/workspace/get-workspace";
import { WorkspaceSettingsForm } from "@/components/workspace/workspace-setting-form";
import React from "react";
import { notFound } from "next/navigation";

const WorkspaceSettings = async ({
  params,
}: {
  params: Promise<{ workspaceId: string }>;
}) => {
  const { workspaceId } = await params;

  const { data } = await getWorkspaceById(workspaceId);
  if (!data) notFound();
  return (
    <div>
      <WorkspaceSettingsForm data={data} />
    </div>
  );
};

export default WorkspaceSettings;
