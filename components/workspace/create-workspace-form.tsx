"use client"
import { workspaceSchema } from '@/lib/schema';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { toast } from 'sonner';
import { createNewWorkspace } from '@/app/actions/workspace';
import { useRouter } from 'next/navigation';



export type createWorkspaceDataType = z.infer<typeof workspaceSchema>
 

export const CreateworkspaceForm = ({ cancelHref }: { cancelHref: string }) => {
    const [pending, setPending] = useState(false);
    const router = useRouter()


    const form = useForm<createWorkspaceDataType>({
        resolver: zodResolver(workspaceSchema),
        defaultValues: {
            description: "",
            name: "",
        }
    });

    const onSubmit = async (data: createWorkspaceDataType) => {
      try {
        setPending(true);
        const { data: res, message } = await createNewWorkspace(data);
        if (!res) {
          toast.error(message);
          return;
        }

        toast.success("Workspace created");
        router.push(`/workspace/${res.id}`)
      } catch (error) {
        console.log(error);
        toast.error("Could not create the workspace. Please try again.");
      } finally {
        setPending(false);
      }
    }
    return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create a workspace</CardTitle>
          <CardDescription>
            Give your projects and tasks a shared home.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Workspace name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter workspace name" {...field} />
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
                        placeholder="What is this workspace for?"
                        className="resize-none"
                      ></Textarea>
                    </FormControl>
                  </FormItem>
                )}
              />

              <div className='flex flex-row items-center gap-4'>
                <Button type="button" variant="outline" disabled={pending} onClick={() => router.replace(cancelHref)}>
                    Cancel
                </Button>
                <Button type="submit" disabled={pending} className="w-full">
                    {pending ? "Creating workspace…" : "Create workspace"}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};
