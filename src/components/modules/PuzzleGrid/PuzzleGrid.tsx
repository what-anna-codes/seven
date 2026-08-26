import { StyledPuzzleGrid } from "./PuzzleGridStyles";
import { useEffect, useState } from "react";
import { Piece } from "./Piece/Piece";
import { PieceProperties } from "./PuzzleGridTypes";
import { ExpandedProject, OnSelectProject } from "@/components/ProjectsGrid/ProjectsGridTypes";
import { createGrid } from "./PuzzleGridUtils";
import { ColoursEnum } from "@/components/generated/graphql";

interface Props {
  projects: ExpandedProject[];
  selectedId: string;
  handleSelect: OnSelectProject;
}

export const PuzzleGrid = ({ selectedId, handleSelect, projects }: Props) => {
  const [grid, setGrid] = useState<PieceProperties[][]>()

  useEffect(() => {
      const properties = createGrid({colCount: 3});
      setGrid(properties);
  }, []);

  const pieces = grid?.map((row) =>
    row.map((piece: PieceProperties) => {
      const project = projects[piece.index];
      const { id, title, colour } = project;

      return (
        <Piece
          key={`piece-${id}`}
          data={project}
          properties={piece}
          active={selectedId === id}
          onClick={() => handleSelect("project", selectedId === id ? ({id: "", title: "", colour: undefined}) : ({id, title, colour }))}
        />
      );
    })
  );

  return <StyledPuzzleGrid>{pieces}</StyledPuzzleGrid>;
};


