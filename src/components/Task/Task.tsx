"use client";
import { useState, useEffect} from "react";
import { DayTaskFragment, ToggleTaskCompletionDocument, UpdateTaskDocument } from "@/generated/graphql";
import { useMutation } from "@apollo/client/react/compiled";
import { Formik } from "formik";
import { Completer, TaskStyled, TaskNameStyled, TaskShortNotesStyled, TaskShortNotesWrapper } from "./TaskStyles";
import { motion } from "motion/react";
import { useSortable } from "@dnd-kit/react/sortable";

interface SourceMove { id: string, from: number, to: number };

export default function Task({task, index, sourceMove}: {sourceMove: SourceMove, task: DayTaskFragment, index: number}) {
  const { id, name, deadline, isCompleted, project, shortNotes } = task || {};
  const [isVisible, setIsVisible] = useState(false);
  const [updateTask] = useMutation(UpdateTaskDocument);
  const [toggleCompletion] = useMutation(ToggleTaskCompletionDocument)

  const {ref} = useSortable({id, index});

  useEffect(() => {
   (sourceMove.id === id) && updateTask({
       variables: {
         id,
         daylistRank: sourceMove.to,
         name: name || "",
         deadline,
         project: project.id
       }
     })
  }, [sourceMove])
  return (
    <div ref={ref} style={{padding: "2rem", border: "1px solid black", marginBottom: "1rem"}}>
      <Formik
        initialValues={{
          name,
          deadline,
          shortNotes
        }}
        enableReinitialize={true}
        onSubmit={({name, deadline, shortNotes}, actions) => updateTask({variables: {
          id,
          name: name || "",
          deadline,
          shortNotes,
          project: project?.id || "",
          daylistRank: index || 9,
        }})}>
        {({values, dirty, handleSubmit}) => (
          <TaskStyled>
            <Completer onClick={() => toggleCompletion({variables: {id, isCompleted: !isCompleted}})}>{isCompleted ? "UNDO" : "COMPLETE!"}</Completer>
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
