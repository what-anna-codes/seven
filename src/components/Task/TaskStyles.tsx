import styled from "styled-components";
import { Form, Field } from "formik";
import { motion } from "motion/react";

export const TaskStyled = styled(Form)`
    display: flex;
    flex-direction: column;
    margin: 1rem;
    position: relative;
`

export const Completer = styled.button`
  position: absolute;
  right: 0;
  bottom: 20;
`

export const TaskNameStyled = styled(Field)`
    height: 48px;
    padding: .2rem .4rem;
    font-size: 1.4rem;
`

export const TaskShortNotesWrapper = styled(motion.div)`
    height: 150px;
    overflow: hidden;
    transition: all 1.5s;
    box-sizing: border-box;
`

export const TaskShortNotesStyled = styled(Field)`
    width: 100%;
    font-size: 1.2rem;
    height: 100%;
    padding: .4rem;
`
