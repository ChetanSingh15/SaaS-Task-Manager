import { db } from "@/lib/db";
import { TaskStatus } from "@/lib/generated/prisma";
import { getProjectMembers, requireProjectAccess } from "@/lib/project-access";


export const getProjectDetails = async (workspaceId: string , projectId: string) => {
    await requireProjectAccess(projectId, workspaceId);
    try {
        
        const [members, project, comments] = await Promise.all([
            getProjectMembers(workspaceId, projectId),
            db.project.findUnique({
                where: {
                    id: projectId,
                },
                include: {
                    tasks: {
                        include: {
                            assignedTo: {
                                select: {name: true, id: true, image: true}
                            },
                            project: {
                                select: {name: true, id: true, workspaceId: true}
                            },
                            attachments: { select: { id: true } },
                        },

                    },
                    activities: {
                        include: {
                            user: {
                                select: {name: true, id: true, image: true}
                            }
                        },
                        orderBy: {createdAt: "desc"},
                        take: 5,
                    }

                }
            }),
            db.comment.findMany({
                where: {projectId},
                include: {
                    user: { select: { name: true, id: true, image: true } }
                },
                orderBy: {createdAt: "desc"},
                take: 5,
            })
        ]);

        const tasks = {
            total: project?.tasks.length,
            completed: project?.tasks.filter((task) => task.status === TaskStatus.COMPLETED).length,
            inProgress: project?.tasks.filter((task) => task.status === TaskStatus.IN_PROGRESS).length,
            overdue: project?.tasks.filter(
                (task) => 
                    task.status !== TaskStatus.COMPLETED && 
                    task.dueDate && 
                    new Date(task.dueDate) < new Date()
            ).length,
            items: project?.tasks
        }


        return {
            project: {
                ...project,
                members
            },
            tasks,
            activities: project?.activities,
            comments
        }
    } catch (error) {
        console.log("Error: ", error)
        return {
            success: false,
            error: true,
            message: "Something went wrong"
        }
    }
}
