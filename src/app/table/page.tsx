"use client";
import { useState } from "react";
import { useQuery } from "@apollo/client/react/compiled";
import {
  DayTaskFragment,
  GetProjectsDocument,
  GetProjectsQuery,

} from "@/components/generated/graphql";
import type {CreateTaskDocument} from "@/components/generated/graphql"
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
  const { data: projectsData } = useQuery(GetProjectsDocument);
  if (!projectsData) return null;

  return (
    <div className="all-data-table" style={{ padding: "2rem" }}>
      {projectsData.projects.map((project) => {
        const { id, title, description, rank, tasks } = project;
        return (
          <div key={project.id}>
            <h2 style={{ fontSize: "4rem" }}>{title}</h2>
            <hr />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{margin: "1rem 0"}}>id: <strong>{project.id}</strong> || colour: <strong>{project.lifegoal?.colour}</strong></div>
              <div></div>
              <div
                style={{
                  padding: "1.5rem",
                  background: "lightgray",
                  lineHeight: 1.5,
                }}>
                <ReactMarkdown>{description}</ReactMarkdown>
              </div>
            </div>
            <div
              style={{
                display: "grid",
                margin: "1rem",
                border: "1px solid transparent",
              }}>
              {project?.tasks.map((task, i) => (
                <div key={task.id} style={{margin: "1rem 0"}}>
                  <h3
                    style={{
                      lineHeight: 2.5,
                      backgroundColor:
                        task.isCompleted || task.completedOn
                          ? "lightgreen"
                          : "#eaeaea",
                    }}>
                    {i + 1}. {task.name}
                  </h3>


                  <div style={{ width: '400px', display: "flex", justifyContent: "space-between", lineHeight: 1.5, display: "flex", gap: "1rem" }}>
                    <span>deadline: {task?.deadline?.toString() ?? "no deadline"}</span>
                    <span>priority: {task.priority}</span>
                    <span>points: {task.points}</span>
                  </div>
                    {task.shortNotes && <div
                style={{
                  padding: "1.5rem",
                  background: "lightgray",
                  lineHeight: 1.5,
                }}>
                <ReactMarkdown>{task.shortNotes}</ReactMarkdown></div>}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
