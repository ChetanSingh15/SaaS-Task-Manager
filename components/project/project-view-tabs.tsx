"use client";

import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import type { TaskProps } from "@/app/data/project/project-table";
import type { ProjectTaskProps } from "@/utils/types";

function ViewLoading() {
  return <Skeleton className="h-32 w-full" aria-label="Loading project view" role="status" />;
}

const ProjectTable = dynamic(
  () => import("@/app/data/project/project-table").then(module => module.ProjectTable),
  { loading: ViewLoading },
);
const ProjectKanban = dynamic(
  () => import("./project-kanban").then(module => module.ProjectKanban),
  { loading: ViewLoading },
);

export function ProjectViewTabs({ dashboard, tasks }: {
  dashboard: ReactNode;
  tasks: (ProjectTaskProps & TaskProps)[];
}) {
  const view = useSearchParams().get("view");
  const activeView = view === "table" || view === "kanban" ? view : "dashboard";

  return (
    <Tabs
      value={activeView}
      onValueChange={(nextView) => {
        const url = new URL(window.location.href);
        url.searchParams.set("view", nextView);
        window.history.pushState(null, "", url);
      }}
      className="w-full"
    >
      <TabsList className="mb-4">
        <TabsTrigger value="dashboard" className="px-1.5 md:px-3">Dashboard</TabsTrigger>
        <TabsTrigger value="table" className="px-1.5 md:px-3">Table</TabsTrigger>
        <TabsTrigger value="kanban" className="px-1.5 md:px-3">Kanban</TabsTrigger>
      </TabsList>
      <TabsContent value="dashboard">{dashboard}</TabsContent>
      <TabsContent value="table"><ProjectTable tasks={tasks} /></TabsContent>
      <TabsContent value="kanban"><ProjectKanban initialTasks={tasks} /></TabsContent>
    </Tabs>
  );
}
