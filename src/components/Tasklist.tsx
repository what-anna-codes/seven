"use client";

import { CreateTaskDocument, GetDayTasksDocument } from "@/generated/graphql";
import { useMutation, useQuery } from "@apollo/client/react/compiled";
import { Form, Formik, Field } from "formik";
import { DateTime } from "luxon";
import { useEffect } from "react";
import Task from "./Task/Task";

export default function Tasklist({day}: {day: DateTime}) {
  const {data, loading, error, refetch} = useQuery(GetDayTasksDocument, {
    fetchPolicy: 'cache-and-network',
    variables: {
      deadline: day.toISODate(),
      userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
    }
  });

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

  return (
    <div>
      <Formik
        initialValues={{
          name: "",
          deadline: day.toISODate(),
          shortNotes: "",
        }}
        onSubmit={(values) => createTask({variables: { data: {
          name: values.name,
          deadline: values.deadline,
          project: {connect: {id: "cmctxh0v49uu407ui1oju5meu"}},
          googleUser: {connect: {email: process.env.NEXT_PUBLIC_DEFAULT_EMAIL}},
          isCompleted: false,
          daylistRank: 7,
          shortNotes: values.shortNotes,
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
      {data?.tasks.map(task => <Task key={task.id} task={task} />)}
    </div>
  );
}
