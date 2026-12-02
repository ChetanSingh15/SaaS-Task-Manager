import { MyTasksTable, TaskProps } from "@/app/data/project/project-table";
import { getMyTasks } from "@/app/data/task/get-my-task";

import React from "react";

const MyTaskPage = async () => {
  const tasks = await getMyTasks();

  return (
    <div>
      <MyTasksTable tasks={tasks as unknown as TaskProps[]} />
    </div>
  );
};

export default MyTaskPage;
