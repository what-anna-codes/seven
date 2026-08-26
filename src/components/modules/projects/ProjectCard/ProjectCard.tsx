"use client";
import { useQuery } from "@apollo/client/react/compiled";
import {
  GetProjectsDocument,
} from "@/components/generated/graphql";
import ProjectForm from "@/components/modules/projects/ProjectForm/ProjectForm";
import { SelectedProject } from "@/components/modules/projects/ProjectTypes";
import Task from "@/components/Task/Task";
import { RAINBOW } from "@/utils/colours";
import {
    StyledProjectCard,
} from "./ProjectCardStyled";
import { getProject, getProjectStats } from "../projectUtils";
import { ProjectStats } from "../ProjectStats/ProjectStats";

export default function ProjectCard({
  selectedProject,
}: {
  selectedProject: SelectedProject;
}) {
  const { data: projectsData } = useQuery(GetProjectsDocument);
  if (!projectsData || !selectedProject) return null;
  const { id, colour } = selectedProject;
  const project = getProject(projectsData?.projects, id ?? "");
  const projectTasks = project?.tasks || [];
  const projectStats = getProjectStats(projectTasks);
  const { label, projectScore } = projectStats || {};
  const hex = RAINBOW.find((col) => col.name === colour)?.hex ?? "gray";
  return (
    <StyledProjectCard $hex={hex}>

      <ProjectStats label={label} projectScore={projectScore} />


         <ProjectForm selectedProject={selectedProject} />

        {/* <CreateTaskForm index={6} day={DateTime.utc()} /> */}
        <div style={{position: 'absolute',
            top: 0, left: '100%', width: '500px'}}>
          {projectTasks.map((task: any, index: number) => (
            <Task
              sourceMove={null}
              key={`task_component_${task.id}`}
              day={task.deadline}
              task={{
                ...task,
                project: {
                  id,
                  lifegoal: { colour },
                },
              }}
              index={index}
            />
          ))}
        </div>


      </StyledProjectCard>
  );
}
