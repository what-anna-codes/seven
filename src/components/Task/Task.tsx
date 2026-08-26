"use client";
import { useState, useEffect } from "react";
import {
  DayTaskFragment,
  DeleteTaskDocument,
  GetProjectsDocument,
  ToggleTaskCompletionDocument,
  UpdateTaskDocument,
  BonusEnum,
} from "@/components/generated/graphql";
import { useQuery, useMutation } from "@apollo/client/react/compiled";
import { Field, Formik } from "formik";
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
import { COLOURS_DATA } from "@/utils/colours";
import { priorityToPoints } from "../modules/points/pointsUtils";

interface SourceMove {
  id: string;
  from: number;
  to: number;
}

export default function Task({
  task,
  index,
  sourceMove,
  day,
}: {
  day: DateTime;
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
    priority,
  } = task || {};
  const { data } = useQuery(GetProjectsDocument);
  const [isExpanded, setExpanded] = useState(false);
  const [currentIndex, setCurrentIndex] = useState<number>();
  const [updateTask] = useMutation(UpdateTaskDocument);
  const [toggleCompletion] = useMutation(ToggleTaskCompletionDocument);
  const [isDisappearing, setDisappearing] = useState(false);
  const [deleteTask] = useMutation(DeleteTaskDocument);
  const { ref } = useSortable({ id, index });
  const colour = taskProject?.lifegoal?.colour
    ? COLOURS_DATA.find((c) => c.name === taskProject.lifegoal?.colour)?.hex
    : "gray";
  useEffect(() => {
    index && index !== currentIndex && setCurrentIndex(index);
  }, [index]);

  useEffect(() => {
    sourceMove && sourceMove?.id === id &&
      updateTask({
        variables: {
          id,
          daylistRank: sourceMove.to,
          name: name || "",
          deadline,
          projectId: taskProject?.id ?? "",
        },
        onCompleted: () => setCurrentIndex(sourceMove.to),
      });
  }, [sourceMove]);
  if (!id || !name || !deadline) return null;

  const slotBonus =
    typeof currentIndex === "number" &&
    (currentIndex === 0 ? 12 : currentIndex < 4 ? 4 : 1);
  const slotBonusName =
    slotBonus === 12
      ? "dailyTop"
      : slotBonus === 4
        ? "dailyHighlight"
        : "regular";

  return (
    <TaskWrapper
      $active={(!isDisappearing).toString()}
      id={`task_wrapper_${id}`}
      ref={ref}>
      <Formik
        initialValues={{
          priority: priority || "D",
          name: name,
          shortNotes: shortNotes ?? "",
          projectId: taskProject?.id ?? "",
          deadline: deadline
        }}
        enableReinitialize={true}
        onSubmit={({ name, priority = "D", deadline, shortNotes, projectId }, actions) => {
          actions.setSubmitting(true);
          updateTask({
            variables: {
              id,
              name,
              shortNotes,
              deadline,
              priority,
              projectId: projectId ?? taskProject?.id ?? "",
              daylistRank: index || task.daylistRank,
            },
            onCompleted: () => actions.setSubmitting(false),
          });
        }}>
        {({ values: v, dirty, handleChange, handleSubmit }) => (
          <TaskStyled id={`task_styled_${id}`}>
            <div style={{ display: "flex", gap: ".5rem" }}>
              <TaskNameStyled
                name="name"
                placeholder="Enter name"
                value={v.name}
                completed={isCompleted || task.completedOn ? "true" : "false"}
                colour={colour ?? "#fff"}
              />
              <ToggleDetailsButton
                type="button"
                onClick={() => setExpanded(!isExpanded)}
                whileTap={{ y: 1 }}>
                {isExpanded ? "Hide" : "Show more"}
              </ToggleDetailsButton>
              <div style={{ display: "flex", alignItems: "center" }}>
                {" "}

                {task?.points ?? 0}
              </div>
            </div>

            <TaskShortNotesWrapper
              animate={{
                height: isExpanded ? 200 : 0,
                opacity: isExpanded ? 1 : 0,
              }}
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

<Field name='deadline' style={{width: '150px', height: '30px'}} type='date' value={v.deadline} />
              {data?.projects && (
                <ProjectSelect
                  onChange={handleChange}
                  name="projectId"
                  defaultValue={taskProject?.id || ""}>
                  {data.projects.map((p) => (
                    <option
                      style={{ color: colour ?? "#ffffffaab" }}
                      value={p.id}
                      key={`project_select_option_${p.id}`}>
                      {p.title}
                    </option>
                  ))}
                </ProjectSelect>
              )}
              <TaskOptionsBar>
                <select onChange={handleChange} name="priority"  defaultValue={priority || ""}>
                  <option value="A">A</option>
                  <option value="B">B</option>
                                    <option value="C">C</option>
                  <option value="D">D</option>

                </select>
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
                  key={`task_postponeOneDay_${id}`}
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
                  key={`task_deleter_${id}`}
                />
              </TaskOptionsBar>
              <Completer
                key={`task_completer_${id}`}
                type="button"
                disabled={isCompleted}
                onDoubleClick={() =>
                  toggleCompletion({
                    variables: {
                      id,
                      completedOn: day.toISODate(),
                      points: priorityToPoints[v.priority ?? "D"] || 0,
                      bonuses: [slotBonusName] as BonusEnum[],
                    },
                  })
                }>
                <CustomIcon path="/icons/kitty-celebration.png" size={82} />
              </Completer>
            </TaskShortNotesWrapper>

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
