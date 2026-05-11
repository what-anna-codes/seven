"use client";

import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@apollo/client/react/compiled";
import { DragDropProvider } from "@dnd-kit/react";
import { Form, Formik, Field } from "formik";
import { DateTime } from "luxon";
import {
  CreateTaskDocument,
  DayTaskFragment,
  GetDayTasksDocument,
} from "@/generated/graphql";
import Task from "./Task/Task";
import CreateTaskForm from "./CreateTaskForm/CreateTaskForm";

export default function Tasklist({ day }: { day: DateTime }) {
  const { data, loading, error, refetch } = useQuery(GetDayTasksDocument, {
    fetchPolicy: "cache-and-network",
    variables: {
      deadline: day.toISODate(),
      userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || "",
    },
  });
  const [sourceMove, setSourceMove] = useState({ id: "", from: 0, to: 0 });

  useEffect(() => {
    refetch({
      deadline: day.toISODate(),
      userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || "",
    });
  }, [day]);

  const [createTask] = useMutation(CreateTaskDocument, {
    refetchQueries: [
      {
        query: GetDayTasksDocument,
        variables: {
          deadline: day.toISODate(),
          userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || "",
        },
      },
      "GetDayTasks",
    ],
  });

  const highestRank =
    [1, 2, 3, 4, 5, 6, 7, 8, 9].find((el) =>
      data?.tasks.every((task: DayTaskFragment) => task.daylistRank !== el),
    ) ?? 9;

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <CreateTaskForm
        key={`create_task_form_${day.toISODate()}`}
        day={day}
        index={highestRank}
      />
      <div
        style={{
          display: "flex",
          letterSpacing: "0.1rem",
          fontSize: "0.9rem",
          color: "grey",
          margin: "1rem 0",
          justifyContent: "center",
        }}>
        points:{" "}
        {data?.tasks
          .filter((t: DayTaskFragment) => t.points)
          .reduce((sum, task) => sum + (task.points || 0), 0)}{" "}
        / 30
      </div>
      <DragDropProvider
        onDragEnd={({ operation }: { operation: any }) => {
          if (!operation?.source || !operation?.source?.id) {
            return;
          }
          const {
            source: { id, index, initialIndex },
            target,
          } = operation || { source: { id: "", index: "" } };
          setSourceMove({ id, from: initialIndex, to: index });
        }}>
        {data?.tasks.map((task: DayTaskFragment, index: number) => (
          <Task
            sourceMove={sourceMove}
            key={`task_component_${task.id}`}
            day={day}
            task={task}
            index={index}
          />
        ))}
      </DragDropProvider>
    </div>
  );
}
