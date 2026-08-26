"use client";

import { useMutation } from "@apollo/client/react/compiled";
import { Formik, FormikHelpers } from "formik";
export const colournames = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "navy",
  "violet",
];

import {
  CreateProjectDocument,
  DeleteProjectDocument,
  GetLifegoalsDocument,
  GetProjectsDocument,
  UpdateProjectDocument,
} from "@/components/generated/graphql";
import {
  ProjectDescriptionStyled,
  ProjectFormStyled,
  ProjectFormWrapper,
  ProjectNameStyled,
} from "./ProjectFormStyles";

import { SelectedProject } from "../ProjectTypes";
import ReactMarkdown from "react-markdown";
import { ProjectTitle } from "../ProjectCard/ProjectCardStyled";
import { useState } from "react";
import Button from "@/components/shared/Button/Button";

export default function ProjectForm({
  selectedProject,
}: {
  selectedProject: SelectedProject;
}) {
  const [createProject] = useMutation(CreateProjectDocument, {
    refetchQueries: [
      {
        query: GetLifegoalsDocument,
        variables: { userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || "" },
      },
      "GetLifegoals",
      {
        query: GetProjectsDocument,
      },
      "GetProjects",
    ],
  });

  const [updateProject] = useMutation(UpdateProjectDocument, {
    refetchQueries: [
      {
        query: GetLifegoalsDocument,
        variables: { userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || "" },
      },
      "GetLifegoals",
    ],
  });
  const [descriptionComponent, setDescriptionComponent] = useState("div");

  const [deleteProject] = useMutation(DeleteProjectDocument, {
    refetchQueries: [
      {
        query: GetLifegoalsDocument,
        variables: { userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || "" },
      },
      "GetLifegoals",
      {
        query: GetProjectsDocument,
      },
      "GetProjects",
    ],
  });

  const isCreating = !selectedProject?.id;

  const submit = (
    values: SelectedProject,
    actions: FormikHelpers<SelectedProject>,
  ) => {
    actions.setSubmitting(true);
    const { lifegoalId, title = "", description = "", rank, id = "" } = values;
    if (isCreating) {
      createProject({
        variables: {
          data: {
            title,
            description,
            rank,
            lifegoal: { connect: { id: lifegoalId } },
            googleUser: {
              connect: { email: process.env.NEXT_PUBLIC_DEFAULT_EMAIL },
            },
          },
        },
        onCompleted: () => actions.setSubmitting(false),
      });
    } else {
      updateProject({
        variables: { id, data: { title, description, rank } },
        onCompleted: () => actions.setSubmitting(false),
      });
    }
  };

  return (
    <ProjectFormWrapper onBlur={() => setDescriptionComponent("div")}>
      <Formik
        enableReinitialize
        initialValues={{
          ...selectedProject,
          title: selectedProject.title || "",
          description: selectedProject.description || "",
        }}
        // @ts-ignore
        onSubmit={submit}>
        {({ values, handleChange, handleSubmit }) => (
          <ProjectFormStyled>
            <ProjectTitle
              onChange={handleChange}
              name="title"
              value={values.title}
            />
            <ProjectDescriptionStyled
              // onBlur={() => setDescriptionTag('div')}
              component={descriptionComponent}
              name="description"
              onClick={() => setDescriptionComponent("textarea")}
              onChange={handleChange}>
              <ReactMarkdown>{values.description}</ReactMarkdown>
            </ProjectDescriptionStyled>
            <Button
              style={{ width: "90%" }}
              type="submit"
              label={isCreating ? "create" : "edit"}
              onClick={handleSubmit}
            />
          </ProjectFormStyled>
        )}
      </Formik>
      <button
        onClick={() =>
          deleteProject({ variables: { id: selectedProject.id || "" } })
        }>
        deleteProject
      </button>
    </ProjectFormWrapper>
  );
}
