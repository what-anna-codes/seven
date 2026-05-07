"use client";

import { CreateTaskDocument, GetDayTasksDocument } from "@/generated/graphql";
import { useMutation, useQuery } from "@apollo/client/react/compiled";
import { Form, Formik, Field } from "formik";

export default function Tasklist() {
  const {data, loading, error} = useQuery(GetDayTasksDocument, {
        fetchPolicy: 'cache-and-network',
        variables: {
          deadline: "2026-05-07",
          userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
      }
  });
  const [createTask] = useMutation(CreateTaskDocument, {
      refetchQueries: [{
          query: GetDayTasksDocument,
          variables: {
              deadline: "2026-05-07",
              userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
          }
      }, 'GetDayTasks'],
  })
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <Formik
        initialValues={{
          name: "",
          deadline: "2026-05-07",
        }}
        onSubmit={(values) => createTask({variables: { data: {
          name: values.name,
          deadline: values.deadline,
          project: {connect: {id: "cmctxh0v49uu407ui1oju5meu"}},
          googleUser: {connect: {email: process.env.NEXT_PUBLIC_DEFAULT_EMAIL}},
          isCompleted: false,
          daylistRank: 7,
          shortNotes: "",
      }}})}>
        {props => (
          <Form>
            <Field key="task_name" name="name" placeholder="Enter name" value={props.values.name} />
          </Form>
        )}
      </Formik>
      {data?.tasks.map(task => <h2 key={task.id}>{task.name}</h2>)}
    </div>
  );
}
