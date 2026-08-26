/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "mutation CreateLifeGoal($data: LifegoalCreateInput!) {\n  createLifegoal(data: $data) {\n    name\n    isActive\n    colour\n    projects(orderBy: rank_ASC) {\n      id\n      title\n      rank\n    }\n    id\n  }\n}": typeof types.CreateLifeGoalDocument,
    "mutation DeleteLifegoal($id: ID!) {\n  deleteLifegoal(where: {id: $id}) {\n    id\n  }\n}": typeof types.DeleteLifegoalDocument,
    "fragment FullLifegoal on Lifegoal {\n  id\n  name\n  description\n  colour\n  isActive\n  projects(orderBy: rank_ASC) {\n    title\n    id\n    rank\n  }\n}": typeof types.FullLifegoalFragmentDoc,
    "query GetLifegoals($userEmail: String!) {\n  lifegoals(where: {googleUser: {email: $userEmail}}) {\n    id\n    colour\n    projects {\n      id\n    }\n  }\n}": typeof types.GetLifegoalsDocument,
    "mutation UpdateLifeGoal($id: ID!, $description: String, $name: String!) {\n  updateLifegoal(where: {id: $id}, data: {description: $description, name: $name}) {\n    description\n    id\n    name\n    colour\n  }\n}": typeof types.UpdateLifeGoalDocument,
    "mutation CreateProject($data: ProjectCreateInput!) {\n  createProject(data: $data) {\n    title\n    id\n    rank\n    description\n    lifegoal {\n      id\n      colour\n    }\n  }\n}": typeof types.CreateProjectDocument,
    "mutation DeleteProject($id: ID!) {\n  deleteProject(where: {id: $id}) {\n    id\n  }\n}": typeof types.DeleteProjectDocument,
    "query GetProjects {\n  projects(first: 30) {\n    id\n    title\n    description\n    rank\n    tasks(first: 20) {\n      id\n      isCompleted\n      completedOn\n      name\n      priority\n      points\n      deadline\n      shortNotes\n    }\n    lifegoal {\n      id\n      colour\n    }\n  }\n}": typeof types.GetProjectsDocument,
    "mutation UpdateProject($id: ID!, $data: ProjectUpdateInput!) {\n  updateProject(where: {id: $id}, data: $data) {\n    id\n    title\n    rank\n    description\n    tasks {\n      ...DayTask\n      __typename\n    }\n    lifegoal {\n      colour\n      id\n      name\n      __typename\n    }\n  }\n}": typeof types.UpdateProjectDocument,
    "mutation CreateTask($data: TaskCreateInput!) {\n  createTask(data: $data) {\n    ...DayTask\n  }\n}": typeof types.CreateTaskDocument,
    "fragment DayTask on Task {\n  __typename\n  id\n  name\n  isCompleted\n  completedOn\n  deadline\n  bonuses\n  points\n  priority\n  daylistRank\n  shortNotes\n  project {\n    id\n    title\n    lifegoal {\n      id\n      colour\n    }\n  }\n}": typeof types.DayTaskFragmentDoc,
    "mutation DeleteTask($id: ID!) {\n  deleted: deleteTask(where: {id: $id}) {\n    id\n    __typename\n  }\n}": typeof types.DeleteTaskDocument,
    "query GetDayTasks($deadline: Date!, $userEmail: String!) {\n  tasks(\n    where: {deadline: $deadline, googleUser: {email: $userEmail}}\n    orderBy: daylistRank_ASC\n  ) {\n    ...DayTask\n  }\n}": typeof types.GetDayTasksDocument,
    "mutation ToggleTaskCompletion($id: ID!, $completedOn: Date!, $points: Int!, $bonuses: [BonusEnum!]) {\n  updateTask(\n    where: {id: $id}\n    data: {completedOn: $completedOn, points: $points, bonuses: $bonuses}\n  ) {\n    __typename\n    id\n    isCompleted\n    completedOn\n    points\n    bonuses\n  }\n}": typeof types.ToggleTaskCompletionDocument,
    "mutation UpdateTask($id: ID!, $name: String!, $deadline: Date!, $daylistRank: Int, $projectId: ID!, $shortNotes: String, $priority: PriorityEnum) {\n  updateTask(\n    where: {id: $id}\n    data: {name: $name, deadline: $deadline, daylistRank: $daylistRank, project: {connect: {id: $projectId}}, shortNotes: $shortNotes, priority: $priority}\n  ) {\n    ...DayTask\n  }\n}": typeof types.UpdateTaskDocument,
};
const documents: Documents = {
    "mutation CreateLifeGoal($data: LifegoalCreateInput!) {\n  createLifegoal(data: $data) {\n    name\n    isActive\n    colour\n    projects(orderBy: rank_ASC) {\n      id\n      title\n      rank\n    }\n    id\n  }\n}": types.CreateLifeGoalDocument,
    "mutation DeleteLifegoal($id: ID!) {\n  deleteLifegoal(where: {id: $id}) {\n    id\n  }\n}": types.DeleteLifegoalDocument,
    "fragment FullLifegoal on Lifegoal {\n  id\n  name\n  description\n  colour\n  isActive\n  projects(orderBy: rank_ASC) {\n    title\n    id\n    rank\n  }\n}": types.FullLifegoalFragmentDoc,
    "query GetLifegoals($userEmail: String!) {\n  lifegoals(where: {googleUser: {email: $userEmail}}) {\n    id\n    colour\n    projects {\n      id\n    }\n  }\n}": types.GetLifegoalsDocument,
    "mutation UpdateLifeGoal($id: ID!, $description: String, $name: String!) {\n  updateLifegoal(where: {id: $id}, data: {description: $description, name: $name}) {\n    description\n    id\n    name\n    colour\n  }\n}": types.UpdateLifeGoalDocument,
    "mutation CreateProject($data: ProjectCreateInput!) {\n  createProject(data: $data) {\n    title\n    id\n    rank\n    description\n    lifegoal {\n      id\n      colour\n    }\n  }\n}": types.CreateProjectDocument,
    "mutation DeleteProject($id: ID!) {\n  deleteProject(where: {id: $id}) {\n    id\n  }\n}": types.DeleteProjectDocument,
    "query GetProjects {\n  projects(first: 30) {\n    id\n    title\n    description\n    rank\n    tasks(first: 20) {\n      id\n      isCompleted\n      completedOn\n      name\n      priority\n      points\n      deadline\n      shortNotes\n    }\n    lifegoal {\n      id\n      colour\n    }\n  }\n}": types.GetProjectsDocument,
    "mutation UpdateProject($id: ID!, $data: ProjectUpdateInput!) {\n  updateProject(where: {id: $id}, data: $data) {\n    id\n    title\n    rank\n    description\n    tasks {\n      ...DayTask\n      __typename\n    }\n    lifegoal {\n      colour\n      id\n      name\n      __typename\n    }\n  }\n}": types.UpdateProjectDocument,
    "mutation CreateTask($data: TaskCreateInput!) {\n  createTask(data: $data) {\n    ...DayTask\n  }\n}": types.CreateTaskDocument,
    "fragment DayTask on Task {\n  __typename\n  id\n  name\n  isCompleted\n  completedOn\n  deadline\n  bonuses\n  points\n  priority\n  daylistRank\n  shortNotes\n  project {\n    id\n    title\n    lifegoal {\n      id\n      colour\n    }\n  }\n}": types.DayTaskFragmentDoc,
    "mutation DeleteTask($id: ID!) {\n  deleted: deleteTask(where: {id: $id}) {\n    id\n    __typename\n  }\n}": types.DeleteTaskDocument,
    "query GetDayTasks($deadline: Date!, $userEmail: String!) {\n  tasks(\n    where: {deadline: $deadline, googleUser: {email: $userEmail}}\n    orderBy: daylistRank_ASC\n  ) {\n    ...DayTask\n  }\n}": types.GetDayTasksDocument,
    "mutation ToggleTaskCompletion($id: ID!, $completedOn: Date!, $points: Int!, $bonuses: [BonusEnum!]) {\n  updateTask(\n    where: {id: $id}\n    data: {completedOn: $completedOn, points: $points, bonuses: $bonuses}\n  ) {\n    __typename\n    id\n    isCompleted\n    completedOn\n    points\n    bonuses\n  }\n}": types.ToggleTaskCompletionDocument,
    "mutation UpdateTask($id: ID!, $name: String!, $deadline: Date!, $daylistRank: Int, $projectId: ID!, $shortNotes: String, $priority: PriorityEnum) {\n  updateTask(\n    where: {id: $id}\n    data: {name: $name, deadline: $deadline, daylistRank: $daylistRank, project: {connect: {id: $projectId}}, shortNotes: $shortNotes, priority: $priority}\n  ) {\n    ...DayTask\n  }\n}": types.UpdateTaskDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation CreateLifeGoal($data: LifegoalCreateInput!) {\n  createLifegoal(data: $data) {\n    name\n    isActive\n    colour\n    projects(orderBy: rank_ASC) {\n      id\n      title\n      rank\n    }\n    id\n  }\n}"): (typeof documents)["mutation CreateLifeGoal($data: LifegoalCreateInput!) {\n  createLifegoal(data: $data) {\n    name\n    isActive\n    colour\n    projects(orderBy: rank_ASC) {\n      id\n      title\n      rank\n    }\n    id\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation DeleteLifegoal($id: ID!) {\n  deleteLifegoal(where: {id: $id}) {\n    id\n  }\n}"): (typeof documents)["mutation DeleteLifegoal($id: ID!) {\n  deleteLifegoal(where: {id: $id}) {\n    id\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment FullLifegoal on Lifegoal {\n  id\n  name\n  description\n  colour\n  isActive\n  projects(orderBy: rank_ASC) {\n    title\n    id\n    rank\n  }\n}"): (typeof documents)["fragment FullLifegoal on Lifegoal {\n  id\n  name\n  description\n  colour\n  isActive\n  projects(orderBy: rank_ASC) {\n    title\n    id\n    rank\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetLifegoals($userEmail: String!) {\n  lifegoals(where: {googleUser: {email: $userEmail}}) {\n    id\n    colour\n    projects {\n      id\n    }\n  }\n}"): (typeof documents)["query GetLifegoals($userEmail: String!) {\n  lifegoals(where: {googleUser: {email: $userEmail}}) {\n    id\n    colour\n    projects {\n      id\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation UpdateLifeGoal($id: ID!, $description: String, $name: String!) {\n  updateLifegoal(where: {id: $id}, data: {description: $description, name: $name}) {\n    description\n    id\n    name\n    colour\n  }\n}"): (typeof documents)["mutation UpdateLifeGoal($id: ID!, $description: String, $name: String!) {\n  updateLifegoal(where: {id: $id}, data: {description: $description, name: $name}) {\n    description\n    id\n    name\n    colour\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation CreateProject($data: ProjectCreateInput!) {\n  createProject(data: $data) {\n    title\n    id\n    rank\n    description\n    lifegoal {\n      id\n      colour\n    }\n  }\n}"): (typeof documents)["mutation CreateProject($data: ProjectCreateInput!) {\n  createProject(data: $data) {\n    title\n    id\n    rank\n    description\n    lifegoal {\n      id\n      colour\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation DeleteProject($id: ID!) {\n  deleteProject(where: {id: $id}) {\n    id\n  }\n}"): (typeof documents)["mutation DeleteProject($id: ID!) {\n  deleteProject(where: {id: $id}) {\n    id\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetProjects {\n  projects(first: 30) {\n    id\n    title\n    description\n    rank\n    tasks(first: 20) {\n      id\n      isCompleted\n      completedOn\n      name\n      priority\n      points\n      deadline\n      shortNotes\n    }\n    lifegoal {\n      id\n      colour\n    }\n  }\n}"): (typeof documents)["query GetProjects {\n  projects(first: 30) {\n    id\n    title\n    description\n    rank\n    tasks(first: 20) {\n      id\n      isCompleted\n      completedOn\n      name\n      priority\n      points\n      deadline\n      shortNotes\n    }\n    lifegoal {\n      id\n      colour\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation UpdateProject($id: ID!, $data: ProjectUpdateInput!) {\n  updateProject(where: {id: $id}, data: $data) {\n    id\n    title\n    rank\n    description\n    tasks {\n      ...DayTask\n      __typename\n    }\n    lifegoal {\n      colour\n      id\n      name\n      __typename\n    }\n  }\n}"): (typeof documents)["mutation UpdateProject($id: ID!, $data: ProjectUpdateInput!) {\n  updateProject(where: {id: $id}, data: $data) {\n    id\n    title\n    rank\n    description\n    tasks {\n      ...DayTask\n      __typename\n    }\n    lifegoal {\n      colour\n      id\n      name\n      __typename\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation CreateTask($data: TaskCreateInput!) {\n  createTask(data: $data) {\n    ...DayTask\n  }\n}"): (typeof documents)["mutation CreateTask($data: TaskCreateInput!) {\n  createTask(data: $data) {\n    ...DayTask\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment DayTask on Task {\n  __typename\n  id\n  name\n  isCompleted\n  completedOn\n  deadline\n  bonuses\n  points\n  priority\n  daylistRank\n  shortNotes\n  project {\n    id\n    title\n    lifegoal {\n      id\n      colour\n    }\n  }\n}"): (typeof documents)["fragment DayTask on Task {\n  __typename\n  id\n  name\n  isCompleted\n  completedOn\n  deadline\n  bonuses\n  points\n  priority\n  daylistRank\n  shortNotes\n  project {\n    id\n    title\n    lifegoal {\n      id\n      colour\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation DeleteTask($id: ID!) {\n  deleted: deleteTask(where: {id: $id}) {\n    id\n    __typename\n  }\n}"): (typeof documents)["mutation DeleteTask($id: ID!) {\n  deleted: deleteTask(where: {id: $id}) {\n    id\n    __typename\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetDayTasks($deadline: Date!, $userEmail: String!) {\n  tasks(\n    where: {deadline: $deadline, googleUser: {email: $userEmail}}\n    orderBy: daylistRank_ASC\n  ) {\n    ...DayTask\n  }\n}"): (typeof documents)["query GetDayTasks($deadline: Date!, $userEmail: String!) {\n  tasks(\n    where: {deadline: $deadline, googleUser: {email: $userEmail}}\n    orderBy: daylistRank_ASC\n  ) {\n    ...DayTask\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation ToggleTaskCompletion($id: ID!, $completedOn: Date!, $points: Int!, $bonuses: [BonusEnum!]) {\n  updateTask(\n    where: {id: $id}\n    data: {completedOn: $completedOn, points: $points, bonuses: $bonuses}\n  ) {\n    __typename\n    id\n    isCompleted\n    completedOn\n    points\n    bonuses\n  }\n}"): (typeof documents)["mutation ToggleTaskCompletion($id: ID!, $completedOn: Date!, $points: Int!, $bonuses: [BonusEnum!]) {\n  updateTask(\n    where: {id: $id}\n    data: {completedOn: $completedOn, points: $points, bonuses: $bonuses}\n  ) {\n    __typename\n    id\n    isCompleted\n    completedOn\n    points\n    bonuses\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation UpdateTask($id: ID!, $name: String!, $deadline: Date!, $daylistRank: Int, $projectId: ID!, $shortNotes: String, $priority: PriorityEnum) {\n  updateTask(\n    where: {id: $id}\n    data: {name: $name, deadline: $deadline, daylistRank: $daylistRank, project: {connect: {id: $projectId}}, shortNotes: $shortNotes, priority: $priority}\n  ) {\n    ...DayTask\n  }\n}"): (typeof documents)["mutation UpdateTask($id: ID!, $name: String!, $deadline: Date!, $daylistRank: Int, $projectId: ID!, $shortNotes: String, $priority: PriorityEnum) {\n  updateTask(\n    where: {id: $id}\n    data: {name: $name, deadline: $deadline, daylistRank: $daylistRank, project: {connect: {id: $projectId}}, shortNotes: $shortNotes, priority: $priority}\n  ) {\n    ...DayTask\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;