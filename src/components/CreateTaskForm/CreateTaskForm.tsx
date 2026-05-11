"use client";

import { useMutation } from "@apollo/client/react/compiled";
import { Formik } from "formik";
import { DateTime } from "luxon";
import { CreateTaskDocument, GetDayTasksDocument } from "@/generated/graphql";
import { CreateTaskFormStyled, CreateTaskFormWrapper, NewTaskNameStyled } from "./CreateTaskFormStyled";

export default function CreateTaskForm({day, index}: {day: DateTime, index: number}) {
  const [createTask] = useMutation(CreateTaskDocument, {
    refetchQueries: [{
      query: GetDayTasksDocument,
      variables: {
        deadline: day.toISODate(),
        userEmail: process.env.NEXT_PUBLIC_DEFAULT_EMAIL || ""
      }
    }, 'GetDayTasks']
  });

  return (
    <CreateTaskFormWrapper $active={(index > 0).toString()}>
      <Formik
        initialValues={{
          name: "",
          deadline: day.toISODate(),
          shortNotes: "",
        }}
        onSubmit={({name, deadline, shortNotes}) => createTask({variables: { data: {
          name,
          deadline,
          project: {connect: {id: "cmoxmhst4vclf06uprrhfmzu2"}},
          googleUser: {connect: {email: process.env.NEXT_PUBLIC_DEFAULT_EMAIL}},
          isCompleted: false,
          daylistRank: index,
          shortNotes,
        }}})}>
        {props => (
          <CreateTaskFormStyled>
            <NewTaskNameStyled
              key="task_name"
              name="name"
              placeholder="Enter name"
              colour="#c9c8cf"
              completed={false}
              value={props.values.name} />
          </CreateTaskFormStyled>
        )}
      </Formik>
    </CreateTaskFormWrapper>
  );
}
