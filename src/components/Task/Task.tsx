"use client";
import { useState, useEffect } from "react";
import {
  DayTaskFragment,
  DeleteTaskDocument,
  GetDayTasksDocument,
  GetProjectsDocument,
  ToggleTaskCompletionDocument,
  UpdateTaskDocument,
} from "@/generated/graphql";
import { useQuery, useMutation } from "@apollo/client/react/compiled";
import { Formik } from "formik";
import {
  Completer,
  ProjectSelect,
  TaskOptionsBar,
  TaskStyled,
  TaskNameStyled,
  TaskShortNotesStyled,
  TaskShortNotesWrapper,
  TaskWrapper,
  ToggleDetailsButton,
} from "./TaskStyles";
import { useSortable } from "@dnd-kit/react/sortable";
import { CustomIcon } from "@/components/shared/CustomIcon/CustomIcon";
import { DateTime } from "luxon";

interface SourceMove {
  id: string;
  from: number;
  to: number;
}

export default function Task({
  task,
  index,
  sourceMove,
}: {
  sourceMove: SourceMove;
  task: DayTaskFragment;
  index: number;
}) {
  const {
    id,
    name,
    deadline,
    isCompleted,
    project: taskProject,
    shortNotes,
  } = task || {deadline: " ", name: " "};
  const { data } = useQuery(GetProjectsDocument);
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState<number>();
  const [updateTask] = useMutation(UpdateTaskDocument);
  const [toggleCompletion] = useMutation(ToggleTaskCompletionDocument);
  const [isDisappearing, setDisappearing] = useState(false);
  const [deleteTask] = useMutation(DeleteTaskDocument);
  const { ref } = useSortable({ id, index });

  useEffect(() => {
    index && index !== currentIndex && setCurrentIndex(index);
  }, [index]);

  useEffect(() => {
    sourceMove.id === id &&
      updateTask({
        variables: {
          id,
          daylistRank: sourceMove.to,
          name: name || "",
          deadline,
          projectId: taskProject?.id ?? "",
        },
      });
  }, [sourceMove]);
  if (!id || !name || !deadline) return null;

  return (
    <TaskWrapper active={!isDisappearing} id={`task_wrapper_${id}`} ref={ref}>
      <Formik
        initialValues={{
          name,
          shortNotes,
          projectId: taskProject?.id || "",
        }}
        enableReinitialize={true}
        onSubmit={({ name, shortNotes, projectId }, actions) => {
          actions.setSubmitting(true);
          updateTask({
            variables: {
              id,
              name,
              shortNotes,
              deadline,
              projectId: projectId || taskProject?.id || "",
              daylistRank: index || 9,
            },
            onCompleted: () => actions.setSubmitting(false),
          });
        }}>
        {({ values: v, dirty, handleChange, handleSubmit }) => (
          <TaskStyled id={`task_styled_${id}`}>
            <div style={{ display: "flex", gap: ".5rem" }}>
              <span>{index}. </span>
              <TaskNameStyled
                name="name"
                placeholder="Enter name"
                value={v.name}
                completed={isCompleted}
                colour={taskProject?.lifegoal?.colour || "white"}
              />
            </div>
            <TaskOptionsBar>
              <CustomIcon
                path="/icons/postpone-one-day.png"
                type="button"
                onClick={() =>
                  updateTask({
                    variables: {
                      id,
                      // @ts-ignore
                      deadline: DateTime.fromISO(deadline)
                        .plus({ days: 1 })
                        .toISODate(),
                      projectId: taskProject?.id || "",
                      name: name || "",
                    },
                    onCompleted: () => setDisappearing(true),
                  })
                }
                size={28}
                key={`${id}_task_postponeOneDay_wrapper`}
              />
              <CustomIcon
                path="/icons/delete.png"
                type="button"
                onClick={() =>
                  deleteTask({
                    variables: { id },
                    onCompleted: () => setDisappearing(true),
                  })
                }
                size={32}
                key={`${id}_task_delete_wrapper`}
              />
            </TaskOptionsBar>
            <TaskShortNotesWrapper
              animate={{ height: isVisible ? 200 : 0 }}
              id={`${id}_shortNotes_wrapper`}
              key="task_shortNotes_wrapper">
              <TaskShortNotesStyled
                resize={"false"}
                component="textarea"
                key="task_shortNotes"
                name="shortNotes"
                placeholder="Enter short notes">
                {v.shortNotes}
              </TaskShortNotesStyled>
              {data?.projects && (
                <ProjectSelect
                  onChange={handleChange}
                  name="projectId"
                  id="projectId">
                  {data.projects.map((p) => (
                    <option
                      style={{ color: p.lifegoal?.colour ?? "gray" }}
                      value={p.id}
                      selected={p.id === taskProject?.id}
                      key={p.id}>
                      {p.title}
                    </option>
                  ))}
                </ProjectSelect>
              )}
              <Completer
                type="button"
                disabled={isCompleted}
                onDoubleClick={() =>
                  toggleCompletion({
                    variables: { id, isCompleted: true },
                  })
                }>
                <CustomIcon
                  path="/icons/kitty-celebration.png"
                  size={82}
                  key="task_complete_wrapper"
                />
              </Completer>
            </TaskShortNotesWrapper>
            <ToggleDetailsButton
              type="button"
              onClick={() => setIsVisible(!isVisible)}
              whileTap={{ y: 1 }}>
              {isVisible ? "Hide details" : "Show details"}
            </ToggleDetailsButton>
            {dirty && (
              <button onSubmit={(e: any) => handleSubmit(e)} type="submit">
                Update Task
              </button>
            )}
          </TaskStyled>
        )}
      </Formik>
    </TaskWrapper>
  );
}
