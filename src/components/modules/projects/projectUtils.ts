import { DayTaskFragment, GetProjectsQuery } from "@/components/generated/graphql";

export const getProject = (projects: GetProjectsQuery['projects'], selectedProjectId: string) => {
    if (!projects) return null;
    return projects
        .find(({ id }) => selectedProjectId === id)


}

export const getProjectStats = (projectTasks: Partial<DayTaskFragment[]>) => {
    if (!projectTasks) return null;

    const count = projectTasks?.length ?? 0;
    const completedCount = projectTasks?.length && projectTasks?.filter(task => task?.isCompleted || task?.completedOn).length
    const label = projectTasks.length === 0 ? '0' : `${completedCount} / ${count}`;
    const projectScore = Array.isArray(projectTasks) && projectTasks.length > 0
        ? projectTasks?.map(task => task?.points ?? 0).reduce((a, b) => a + b)
        : 0;
    return { count, completedCount, label, projectScore }
}