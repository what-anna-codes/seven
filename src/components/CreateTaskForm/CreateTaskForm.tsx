"use client";

import { useMutation } from "@apollo/client/react/compiled";
import { Formik } from "formik";
import { DateTime } from "luxon";
import { CreateTaskDocument, GetDayTasksDocument } from "@/components/generated/graphql";
import { CreateTaskFormStyled, CreateTaskFormWrapper, NewTaskNameStyled } from "./CreateTaskFormStyled";

export enum PriorityEnum {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D'
}

export default function CreateTaskForm({day, index = 0}: {day: DateTime, index?: number}) {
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
    <CreateTaskFormWrapper key={`create_task_form_${day.toISODate()}`}>
      <Formik
        initialValues={{
          name: "",
          priority: "D",
          deadline: day.toISODate(),
          shortNotes: "",
        }}
        onSubmit={({name, priority, deadline, shortNotes}) => createTask({variables: { data: {
          name,
          deadline,
          //@ts-ignore
          priority,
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
              completed={"false"}
              value={props.values.name} />
              <button>create task</button>
          </CreateTaskFormStyled>
        )}
      </Formik>
    </CreateTaskFormWrapper>
  );
}
