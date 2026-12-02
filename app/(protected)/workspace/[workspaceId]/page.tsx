import { format, startOfDay } from "date-fns";
import { ArrowRight, Folder } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWorkspaceOverview } from "@/app/data/workspace/get-workspace-overview";
import { CreateProjectForm } from "@/components/project/create-project-form";
import { ProjectAvatar } from "@/components/project/project-avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const cardLink = "transition-colors hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default async function WorkspaceHome({ params }: { params: Promise<{ workspaceId: string }> }) {
  const { workspaceId } = await params;
  const overview = await getWorkspaceOverview(workspaceId);
  if (!overview) notFound();

  const { projects, tasks, canCreateProject, workspaceMembers, userId } = overview;
  const workspaceHref = `/workspace/${workspaceId}`;
  const today = startOfDay(new Date());

  return (
    <div className="max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Home</h1>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section aria-labelledby="projects-heading" className="space-y-3">
          <h2 id="projects-heading" className="text-lg font-semibold">Projects</h2>

          {projects.length > 0 ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {projects.map(project => (
                <li key={project.id} className="min-w-0">
                  <Link
                    href={`${workspaceHref}/projects/${project.id}`}
                    className={`${cardLink} block h-full rounded-lg border bg-card p-4`}
                  >
                    <div className="flex items-center gap-2">
                      <ProjectAvatar name={project.name} />
                      <span className="min-w-0 flex-1 break-words font-medium">{project.name}</span>
                      <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                    </div>
                    {project.description && (
                      <p className="mt-2 line-clamp-2 break-words text-sm text-muted-foreground">{project.description}</p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Card className="space-y-3 p-5">
              <Folder aria-hidden="true" className="size-5 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                {canCreateProject ? "Create a project to start organizing tasks in this workspace." : "Ask a workspace owner for access to a project."}
              </p>
              {canCreateProject && (
                <CreateProjectForm workspaceMembers={workspaceMembers} currentUserId={userId} triggerLabel="Create project" />
              )}
            </Card>
          )}
        </section>

        <section aria-labelledby="upcoming-tasks-heading" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <h2 id="upcoming-tasks-heading" className="text-lg font-semibold">My upcoming tasks</h2>
            <Link href={`${workspaceHref}/my-tasks`} className="rounded-sm text-sm text-muted-foreground hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              View my tasks
            </Link>
          </div>

          <Card>
            {tasks.length === 0 ? (
              <p className="p-5 text-sm text-muted-foreground">You have no open tasks assigned to you in this workspace.</p>
            ) : (
              <ul className="divide-y">
                {tasks.map(task => (
                  <li key={task.id}>
                    <Link
                      href={`${workspaceHref}/projects/${task.project.id}/${task.id}`}
                      className={`${cardLink} flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-md p-4`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium">{task.title}</div>
                        <div className="truncate text-xs text-muted-foreground">{task.project.name}</div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <time dateTime={task.dueDate.toISOString()} className="text-xs text-muted-foreground">
                          {format(task.dueDate, "MMM d, yyyy")}
                        </time>
                        {task.dueDate < today && <Badge variant="destructive">Overdue</Badge>}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </section>
      </div>
    </div>
  );
}
