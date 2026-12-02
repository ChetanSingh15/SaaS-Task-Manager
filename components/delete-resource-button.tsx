"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deleteProject } from "@/app/actions/project";
import { deleteTask } from "@/app/actions/task";
import { Button } from "@/components/ui/button";
import { ConfirmationDialog } from "@/components/confirmation-dialog";

export function DeleteResourceButton({ type, id, returnTo }: { type: "task" | "project"; id: string; returnTo: string }) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const router = useRouter();
  async function remove() {
    setPending(true);
    try {
      await (type === "task" ? deleteTask(id) : deleteProject(id));
      toast.success(`${type === "task" ? "Task" : "Project"} deleted`);
      router.push(returnTo);
      router.refresh();
    } catch {
      toast.error(`Unable to delete ${type}. Check your permissions and try again.`);
    } finally {
      setPending(false);
      setOpen(false);
    }
  }
  return <>
    <Button variant="destructive" disabled={pending} onClick={() => setOpen(true)}>Delete {type}</Button>
    <ConfirmationDialog isOpen={open} onCancel={() => setOpen(false)} onConfirm={remove}
      title={`Delete ${type}`} message={`Delete this ${type}? This cannot be undone.`} />
  </>;
}
