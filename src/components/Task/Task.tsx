"use client";
import { useState} from "react";
import { DayTaskFragment, UpdateTaskDocument } from "@/generated/graphql";
import { useMutation } from "@apollo/client/react/compiled";
import { Formik } from "formik";
import {TaskStyled, TaskNameStyled, TaskShortNotesStyled, TaskShortNotesWrapper} from "./TaskStyles";
import { motion } from "motion/react";

export default function Task({task}: {task: DayTaskFragment}) {
  const { id, name, deadline, shortNotes } = task || {};
  const [isVisible, setIsVisible] = useState(false);
  const [updateTask] = useMutation(UpdateTaskDocument);


  return (
    <div>
      <Formik
        initialValues={{
          name,
          deadline,
          shortNotes
        }}
        enableReinitialize={true}
        onSubmit={(values, actions) => updateTask({variables: {
          id,
          name: values.name || "",
          deadline: values.deadline,
          shortNotes: values.shortNotes || "",
          project: task?.project?.id || "",
          daylistRank: task?.daylistRank || 8,
        }})}>
        {({values, dirty, handleSubmit}) => (
          <TaskStyled>
            <TaskNameStyled key="task_name" name="name" placeholder="Enter name" value={values.name} />
            <TaskShortNotesWrapper layout animate={{height: isVisible ? 250 : 1}} id={`${id}_shortNotes_wrapper`} key="task_shortNotes_wrapper">
              <TaskShortNotesStyled component="textarea" key="task_shortNotes" name="shortNotes" placeholder="Enter short notes">
                {values.shortNotes}
              </TaskShortNotesStyled>
            </TaskShortNotesWrapper>
            <motion.button
              type="button"
              onClick={() => setIsVisible(!isVisible)}
              whileTap={{ y: 1 }}>
                {isVisible ? "Hide details" : "Show details"}
            </motion.button>
            {dirty && <button onSubmit={(e:any) => handleSubmit(e)} type="submit">
              Update Task
            </button>}
          </TaskStyled>
        )}
      </Formik>
    </div>
  );
}
