import { ProjectStatsStyled } from "./ProjectStatsStyled";

export function ProjectStats({
  label,
  projectScore,
}: {
  label: string | undefined;
  projectScore: number | undefined;
}) {
  return (
    <ProjectStatsStyled>
      Tasks completed: <strong>{label}</strong>. Project score:{" "}
      <strong>{projectScore}</strong>.
    </ProjectStatsStyled>
  );
}
