"use client";

import {useState, useEffect } from "react";
import { useMutation, useQuery } from "@apollo/client/react/compiled";
import {DragDropProvider} from '@dnd-kit/react';
import { Form, Formik, Field } from "formik";
import { DateTime } from "luxon";
import { CreateTaskDocument, DayTaskFragment, GetDayTasksDocument } from "@/generated/graphql";
import Task from "./Task/Task";

export default function Tasklist({day}: {day: DateTime}) {
  const {data, loading, error, refetch} = useQuery(GetDayTasksDocument, {
    fetchPolicy: 'cache-and-network',
    variables: {
      deadline: day.toISODate(),
      userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
    }
  });
  const [sourceMove, setSourceMove] = useState({id: "", from: 0, to: 0})
    const [isDropped, setIsDropped] = useState(false);


  useEffect(() => {
    refetch({
      deadline: day.toISODate(),
      userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
    });
  }, [day]);

  const [createTask] = useMutation(CreateTaskDocument, {
    refetchQueries: [{
      query: GetDayTasksDocument,
      variables: {
        deadline: day.toISODate(),
        userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
      }
    }, 'GetDayTasks']
  })

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  const highestRank = data?.tasks.reduce((highest, current) =>
            current.daylistRank > highest.daylistRank ? current : highest);

  return (
    <div>
      <Formik
        initialValues={{
          name: "",
          deadline: day.toISODate(),
          shortNotes: "",
        }}
        onSubmit={({name, deadline, shortNotes}) => createTask({variables: { data: {
          name,
          deadline,
          project: {connect: {id: "cmctxh0v49uu407ui1oju5meu"}},
          googleUser: {connect: {email: process.env.NEXT_PUBLIC_DEFAULT_EMAIL}},
          isCompleted: false,
          daylistRank: data?.tasks.reduce((highest, current) =>
            current.daylistRank > highest.daylistRank ? current : highest),
          shortNotes,
        }}})}>
        {props => (
          <Form>
            <Field
              key="task_name"
              name="name"
              placeholder="Enter name"
              value={props.values.name} />
          </Form>
        )}
      </Formik>
      <DragDropProvider onDragEnd={({operation}: {operation}) => {
        const { source: {id, index, initialIndex}, target } = operation || {source: {}};
        if (!source) return;
        setSourceMove({id, from: initialIndex, to: index});
      }}>
        {data?.tasks.map((task: DayTaskFragment, index: number) =>
          <Task sourceMove={sourceMove} key={task.id} task={task} index={index} />)}
      </DragDropProvider>
    </div>
  );
}
