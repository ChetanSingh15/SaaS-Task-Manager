"use client"

import { useWorkspaceId } from "@/hooks/use-workspace-id";
import { projectSchema } from "@/lib/schema";
import type { WorkspaceMembersProps } from "@/utils/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import { toast } from "sonner";
import { createNewProject } from "@/app/actions/project";
import { useRouter } from "next/navigation";

interface Props {
    workspaceMembers: WorkspaceMembersProps[];
    currentUserId: string;
    triggerLabel?: string;
}

export type ProjectDataType = z.infer<typeof projectSchema>

export const CreateProjectForm = ({ workspaceMembers, currentUserId, triggerLabel }: Props) => {
    const workspaceId = useWorkspaceId();
    const [open, setOpen] = useState(false)
    const selectableMembers = workspaceMembers.filter(member => member.acessLevel !== "OWNER" && member.userId !== currentUserId)
    const [pending, setPending] = useState(false)
    const router = useRouter()
    const form = useForm<ProjectDataType>({
        resolver: zodResolver(projectSchema),
        defaultValues: {
            name: "",
            description: "",
            memberAccess: [],
            workspaceId: workspaceId as string,
        }
    })

    const handleSubmit = async (data: ProjectDataType) => {
        try {
            setPending(true)

            await createNewProject(data)
            form.reset();
            setOpen(false);
            toast.success("Project created");
            router.refresh()
        } catch (error) {
            console.log(error);

            toast.error("Could not create the project. Please try again.");
        }finally{
            setPending(false)
        }
     }
    return <>
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    size={triggerLabel ? "sm" : "icon"}
                    variant={triggerLabel ? "default" : "ghost"}
                    className={triggerLabel ? undefined : "size-8 shrink-0"}
                    aria-label="Create project"
                    title="Create project"
                >
                    <Plus />
                    {triggerLabel}
                </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90dvh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Create a project</DialogTitle>
                    </DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Project name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter project name" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Description (optional)</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                {...field}
                                                placeholder="What is this project for?"
                                                className="resize-none"
                                            ></Textarea>
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <div>
                                <FormField
                                    control={form.control}
                                    name="memberAccess"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Project access
                                            </FormLabel>
                                            <FormDescription className="text-xs text-muted-foreground mb-4">
                                                Workspace owners and the project creator have access automatically.
                                            </FormDescription>
                                            <div>
                                                {
                                                    selectableMembers.map((member) => (
                                                        <div key={member?.userId} className="flex items-center space-x-2">
                                                            <Checkbox
                                                                id={member.userId}
                                                                checked={field.value?.includes(member.userId)}
                                                                onCheckedChange={(checked) => {
                                                                    const currentValue = field.value || [];
                                                                    if (checked) {
                                                                        field.onChange([
                                                                            ...currentValue,
                                                                            member.userId
                                                                        ]);
                                                                    } else {
                                                                        field.onChange(
                                                                            currentValue.filter(
                                                                                (id) => id !== member.userId
                                                                            )
                                                                        );
                                                                    }
                                                                }}
                                                            />

                                                            <label htmlFor={member.userId} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 capitalize cursor-pointer" >
                                                                {member.user.name} ({member.acessLevel.toLowerCase()})
                                                            </label>
                                                        </div>
                                                    ))
                                                }
                                            </div>
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div className='flex flex-row items-center gap-4'>
                                <Button type="button" variant={"outline"} disabled={pending} onClick={() => setOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={pending} className="w-full">
                                    {pending ? "Creating project…" : "Create project"}
                                </Button>
                            </div>
                        </form>
                    </Form>
            </DialogContent>
        </Dialog>
    </>
}
