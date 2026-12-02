"use server";

import { ProjectDataType } from "@/components/project/create-project-form";
import { userRequired } from "../data/user/is-User-Authenticated";
import { db } from "@/lib/db";
import { projectSchema } from "@/lib/schema";
import { requireProjectAccess } from "@/lib/project-access";
import { revalidatePath } from "next/cache";

export const createNewProject = async (data: ProjectDataType) => {
    const {user} = await userRequired()

    const validatedData = projectSchema.parse(data);

    const workspaceMembers = await db.workspaceMember.findMany({
        where: {
            workspaceId: data.workspaceId,
        }
    })

    const isUserMember = workspaceMembers.some((member) => member.userId === user?.id)
    if(!isUserMember || workspaceMembers.find(member => member.userId === user?.id)?.acessLevel === "VIEWER") {
        throw new Error("Unauthorized to create project in this workspace.")
    }

    const memberIds = [...new Set([...(validatedData.memberAccess ?? []), user!.id])];
    const selectedMembers = memberIds.map(id => workspaceMembers.find(member => member.userId === id));
    if (selectedMembers.some(member => !member)) throw new Error("Invalid workspace member");

    await db.project.create({
        data: {
            name: validatedData.name,
            description: validatedData.description || "",
            workspaceId: validatedData.workspaceId,
            projectAccess: {
                create: selectedMembers.map((member) => ({
                    workspaceMemberId: member!.id,
                    hasAccess: true
                }))
            },
            activities: {
                create: {
                    type: "PROJECT_CREATED",
                    description: `created project ${validatedData.name}`,
                    userId: user?.id as string, 
                }
            }

        }
    })


    return {success: true};
};

export const postComment = async (
  workspaceId: string,
  projectId: string,
  content: string
) => {
  const { user } = await requireProjectAccess(projectId, workspaceId, true);
  if (!content.trim() || content.length > 5000) throw new Error("Invalid comment");

  const comment = await db.comment.create({
    data: {
      content,
      projectId,
      userId: user?.id as string,
    },
  });

  return comment;
};

export const deleteProject = async (projectId: string) => {
  const { member, project } = await requireProjectAccess(projectId, undefined, true);
  if (member.acessLevel !== "OWNER") throw new Error("Only workspace owners can delete projects");
  await db.project.delete({ where: { id: projectId } });
  revalidatePath(`/workspace/${project.workspaceId}`);
  return { success: true };
};

export const deleteComment = async (commentId: string) => {
  const comment = await db.comment.findUnique({ where: { id: commentId }, select: { userId: true, projectId: true } });
  if (!comment) throw new Error("Comment not found");
  const { user, member, project } = await requireProjectAccess(comment.projectId, undefined, true);
  if (comment.userId !== user.id && member.acessLevel !== "OWNER") throw new Error("Unauthorized to delete comment");
  await db.comment.delete({ where: { id: commentId, projectId: project.id } });
  revalidatePath(`/workspace/${project.workspaceId}/projects/${project.id}`);
  return { success: true };
};
