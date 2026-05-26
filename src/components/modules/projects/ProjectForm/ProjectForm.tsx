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
} from "@/generated/graphql";
import {
  ProjectDescriptionStyled,
  ProjectFormStyled,
  ProjectFormWrapper,
  ProjectNameStyled,
} from "./ProjectFormStyles";

import { SelectedProject } from "../ProjectTypes";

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
    <ProjectFormWrapper>
      <Formik
        enableReinitialize
        initialValues={{
          ...selectedProject,
          title: selectedProject.title || "",
          description: selectedProject.description || "",
        }}
      // @ts-ignore
        onSubmit={submit}>
        {({ values, handleChange }) => (
          <ProjectFormStyled>
            <ProjectNameStyled
              colour={selectedProject.colour}
              onChange={handleChange}
              name="title"
              value={values.title}
            />
            <ProjectDescriptionStyled
              component="textarea"
              name="description"
              onChange={handleChange}>
              {values.description}
            </ProjectDescriptionStyled>
            <button type="submit">{isCreating ? "create" : "edit"}</button>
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
