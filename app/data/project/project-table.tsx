"use client";

import { DataTable } from "@/components/data-table";
import { columns, myTaskColumns, TaskTableItem } from "@/components/project/columns";



export type TaskProps = TaskTableItem;

export const ProjectTable = ({ tasks }: { tasks: TaskProps[] }) => {
  return <DataTable columns={columns} data={tasks} />;
};

export const MyTasksTable = ({ tasks }: { tasks: TaskProps[] }) => (
  <DataTable columns={myTaskColumns} data={tasks} />
);
