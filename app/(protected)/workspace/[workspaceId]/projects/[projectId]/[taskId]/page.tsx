
import { getTaskById } from "@/app/data/task/get-task-by-id";
import { TaskComment } from "@/components/task/task-comment";
import { TaskDetails } from "@/components/task/task-details";
import { redirect } from "next/navigation";
import React from "react";

interface PageProps {
  params: Promise<{
    taskId: string;
    workspaceId: string;
    projectId: string;
  }>;
}

const TaskIdPage = async ({ params }: PageProps) => {
  const { taskId, workspaceId, projectId } = await params;

  const { task, comments } = await getTaskById(taskId, workspaceId, projectId);

  if (!task) redirect("/not-found");

  return (
    <div className="flex flex-col gap-6 pb-6 lg:flex-row">
      <div className="min-w-0 flex-1">
        <TaskDetails task={task as unknown as React.ComponentProps<typeof TaskDetails>["task"]} />
      </div>

      <div className="w-full lg:w-[400px]">
        <TaskComment comments={comments} />
      </div>
    </div>
  );
};

export default TaskIdPage;
