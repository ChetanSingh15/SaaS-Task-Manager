import { getProjectDetails } from '@/app/data/project/get-projectDetails';
import { ProjectDashboard } from '@/components/project/project-dashboard';
import { ProjectViewTabs } from '@/components/project/project-view-tabs';
import { CommentProps, ProjectProps } from '@/utils/types';
import React from 'react'
import { notFound } from 'next/navigation';

interface ProjectPageProps {
  params: Promise<{ workspaceId: string; projectId: string }>;
}


const ProjectPage = async (props: ProjectPageProps) => {
  const { workspaceId , projectId } = await props.params;
  const { project, tasks, comments, activities } = await getProjectDetails(workspaceId, projectId)
  if (!project?.id || !tasks?.items || !activities || !comments) notFound();

  return (
    <div className='flex flex-col gap-6 pb-3'>
      <ProjectViewTabs
        dashboard={
          <ProjectDashboard
            project={project as unknown as ProjectProps}
            tasks={tasks as React.ComponentProps<typeof ProjectDashboard>["tasks"]}
            activities={activities}
            comments={comments as CommentProps[]}
          />
        }
        tasks={tasks.items}
      />
    </div>
  )
}

export default ProjectPage
