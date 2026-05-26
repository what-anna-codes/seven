"use client";
import { useState } from "react";
import { useQuery } from "@apollo/client/react/compiled";
import { GetProjectsDocument } from "@/generated/graphql";
import ProjectForm from "@/components/modules/projects/ProjectForm/ProjectForm";
import { SelectedProject } from "@/components/modules/projects/ProjectTypes";
import ProjectList from "@/components/modules/projects/ProjectList/ProjectList";

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<SelectedProject>({
    lifegoalId: "",
    id: "",
    colour: "red",
    rank: 2,
  });
  const { data: projectsData } = useQuery(GetProjectsDocument);
  if (!projectsData) return null;

  return (
    <div>
      <main>
        <ProjectList
          projects={projectsData?.projects}
          setSelectedProject={setSelectedProject}
        />
        <ProjectForm selectedProject={selectedProject} />
        <div>
          {projectsData?.projects
            .find(({ id }) => selectedProject.id === id)
            ?.tasks.map((el) => (
              <div>
                {el.name} - {el.isCompleted.toString()}
              </div>
            ))}
        </div>
      </main>
    </div>
  );
}
