import type { Task, TaskStatus } from "@/lib/generated/prisma";
import { CommentProps, ProjectProps } from "@/utils/types"
import { ProjectHeader } from "./project-header";
import { Card } from "../ui/card";
import { TaskDistributionChart } from "./task-distribution-chart";
import { ActivityFeed, Activity } from "./activity-feed";
import { CommentList } from "./comment-list";
import { CircleProgress } from "./circle-progress";


interface ProjectDashboardProps {
    project: ProjectProps;
    tasks: {
        completed: number;
        inProgress: number;
        overdue: number;
        total: number;
        items: Task[];
    };
    activities: Activity[];
    comments: CommentProps[];
}

export const ProjectDashboard = ({
    project,
    tasks,
    activities,
    comments
}: ProjectDashboardProps) => {
    const counts: Partial<Record<TaskStatus, number>> = {};
    for (const { status } of tasks.items) {
        counts[status] = (counts[status] ?? 0) + 1;
    }

    return <>
        <div className="flex flex-col gap-6">
            <ProjectHeader project={project as unknown as ProjectProps} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <Card className="pt-2 pb-2">
                    <CircleProgress
                        title="Completed"
                        value={tasks.total ? (tasks.completed / tasks.total) * 100 : 0}
                        subTitle={`${tasks.completed}/${tasks.total} tasks`}
                        variant="success"
                    />
                </Card>
                <Card className="pt-2 pb-2">
                    <CircleProgress
                        title="In progress"
                        value={tasks.total ? (tasks.inProgress / tasks.total) * 100 : 0}
                        subTitle={`${tasks.inProgress}/${tasks.total} tasks`}
                        variant="inProgress"
                    />
                </Card>
                <Card className="pt-2 pb-2">
                    <CircleProgress
                        title="Overdue"
                        value={tasks.total ? (tasks.overdue / tasks.total) * 100 : 0}
                        subTitle={`${tasks.overdue}/${tasks.total} tasks`}
                        variant="warning"
                    />
                </Card>
                <Card className="flex flex-col items-center gap-3 p-3">
                    <h3 className="text-sm font-medium text-muted-foreground">Team members</h3>
                    <p className="text-3xl font-semibold">{project.members.length}</p>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <TaskDistributionChart counts={counts} />
                <Card className="p-4">
                    <h3 className="mb-2 text-lg font-semibold">Recent activity</h3>
                    <ActivityFeed activities={activities.slice(0, 5)} />
                </Card>
                <Card className="p-4">
                    <h3 className="mb-2 text-lg font-semibold">Recent comments</h3>
                    <CommentList comments={comments.slice(0, 5)} />
                </Card>
            </div>
        </div>
    </>
}
