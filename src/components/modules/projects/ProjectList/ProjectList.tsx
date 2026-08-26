"use client";

import { SetStateAction, Dispatch, useState } from "react";
import { useQuery } from "@apollo/client/react/compiled";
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
  GetLifegoalsDocument,
  GetProjectsQuery,
} from "@/components/generated/graphql";
import ProjectSlot from "../ProjectSlot/ProjectSlot";
import { StyledProjectlist } from "./ProjectListStyled";
import { SelectedProject } from "../ProjectTypes";

export default function ProjectList({projects, setSelectedProject}:{
  projects: GetProjectsQuery['projects'],
  setSelectedProject: Dispatch<SetStateAction<SelectedProject>>
}) {

  const { data, loading, error } = useQuery(GetLifegoalsDocument, {
    fetchPolicy: "cache-and-network",
    variables: {
      userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || "",
    },
  });
const [isShowingLabels, setShowingLabels] = useState(true);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  const { lifegoals } = data || {};

  const gridIds = colournames.map((colName) => {
    const projects = lifegoals?.find((g) => g.colour === colName)?.projects ?? [];
    const blanks = Array.from({ length: 3 }, (_, i) => `blank_${i}_${colName}`);
    return [...projects.map(({ id }) => id), ...blanks].slice(0,3);
  });

  return (
    <StyledProjectlist>
      {/* {gridIds.map((col, colIndex) =>
        col.map((id, rowIndex) => {
          const project = projects?.find(p => p.id === id);
          const colour = colournames[colIndex];
          const lifegoalId = lifegoals?.find(l => l.colour === colour)?.id;
          return (
          <ProjectSlot
          onClick={() => setSelectedProject({...project,
            rank: rowIndex,
            colour: colournames[colIndex],
            description: project?.description || "",
            lifegoalId: lifegoalId ?? ""})}
            isShowingLabels={isShowingLabels}
          data={project} key={id} id={id} colour={colour} />
        )})
      )} */}
      {gridIds.map((col, colIndex) =>
        col.map((id, rowIndex) => {
          const project = projects?.find(p => p.id === id);
          const colour = colournames[colIndex];
          const lifegoalId = lifegoals?.find(l => l.colour === colour)?.id;

          return (
          <ProjectSlot
          onClick={() => setSelectedProject({...project,
            rank: rowIndex,
            colour: colournames[colIndex],
            description: project?.description || "",
            lifegoalId: lifegoalId ?? ""})}
            isShowingLabels={isShowingLabels}
          data={project} key={id} id={id} colour={colour} />
        )})
      )}
      <div
      onClick={() => setShowingLabels(!isShowingLabels)}
      style={{position: 'absolute', top: "310px", background: "#fff", color: "#555", padding: '0.5rem' }}>
        {isShowingLabels ? 'show icons' : 'show labels'}</div>
    </StyledProjectlist>
  );
}
