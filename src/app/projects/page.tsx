"use client";
import { useState } from "react";
import { useQuery } from "@apollo/client/react/compiled";
import {
  DayTaskFragment,
  GetProjectsDocument,
  GetProjectsQuery,
} from "@/components/generated/graphql";
import ProjectForm from "@/components/modules/projects/ProjectForm/ProjectForm";
import { SelectedProject } from "@/components/modules/projects/ProjectTypes";
import ProjectList from "@/components/modules/projects/ProjectList/ProjectList";
import ReactMarkdown from "react-markdown";
import Task from "@/components/Task/Task";
import { RAINBOW } from "@/utils/colours";
import CreateTaskForm from "@/components/CreateTaskForm/CreateTaskForm";
import { DateTime } from "luxon";
import ProjectCard from "@/components/modules/projects/ProjectCard/ProjectCard";

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<SelectedProject>({
    lifegoalId: "",
    id: "",
    colour: "red",
    rank: 2,
  });
  const { data: projectsData } = useQuery(GetProjectsDocument);
  if (!projectsData) return null;
  const projectTasks = projectsData?.projects
                .find(({ id }) => selectedProject.id === id)
                ?.tasks || [];
  const count = projectTasks?.length ?? 0;
const completedCount = projectTasks?.length && projectTasks?.filter(task => task?.isCompleted || task?.completedOn).length
const label = projectTasks.length === 0 ? '0' : `${completedCount} / ${count}`;
const projectScore = Array.isArray(projectTasks) && projectTasks.length > 0
? projectTasks?.map(task => task?.points ?? 0).reduce((a,b) => a + b)
: 0;

  return (
    <div style={{ width: '100vw', minHeight: '100vh', height: 'fit-content',
    filter: "saturate(120%) hue-rotate(10deg) brightness(110%)",
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start" }}>
{/*
        <div
          style={{ boxShadow: selectedProject?.id ? `${RAINBOW.find(col => col.name === selectedProject.colour)?.hex} 0 10px 550px 2px` : "transparent" }}>
</div> */}
<ProjectCard selectedProject={selectedProject} />
        <ProjectList
          projects={projectsData?.projects}
          setSelectedProject={setSelectedProject}
        />


    </div>
  );
}
