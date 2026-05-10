import styled from "styled-components";
import { Form, Field } from "formik";
import { motion } from "motion/react";

export const TaskWrapper = styled.div<{active: boolean}>`
  padding: ${({active}) => active ? "1rem" : 0};
  overflow: hidden;
  transition: all .6s;
  height: ${({active}) => active ? "auto" : 0};
  @media screen and (min-width: 600px) {
    padding-left: 2rem;
    padding-right: 2rem;
  }
`

export const TaskStyled = styled(Form)`
  display: flex;
  flex-direction: column;
  position: relative;
`

export const Completer = styled.button`
  position: absolute;
  right: 20px;
  bottom: 4px;
  cursor: pointer;
  background: transparent;
  z-index: 100;

  &:hover {
    opacity: 1;
    filter: saturate(150%);
  }

  &:disabled {
    pointer-events: none;
    filter: grayscale(100%);
  }
`

export const TaskNameStyled = styled(Field)<{colour: string, completed: boolean}>`
  width: 100%;
  height: 36px;
  padding: .2rem .4rem;
  font-size: 1.4rem;
  background-color: ${({colour, completed}) => completed ? colour : "white"};
`

export const TaskShortNotesWrapper = styled(motion.div)`
  height: 0px;
  transition: all 1.5s;
  box-sizing: border-box;
  margin-bottom: 0.4rem;
  display: flex;
  flex-direction: column;
  overflow: auto;
  position: relative;
`

export const TaskShortNotesStyled = styled(Field)`
  width: 100%;
  overflow: auto;
  font-size: 1.2rem;
  height: calc(100% - 40px);
  z-index: 3;
  padding: 0.4rem 0.8rem;
  border: 6px solid transparent;
  border-top: none;
  outline: none;
  border-radius: 0 0 10px 10px;
  background-color: transparent;
  transition: all 0.5s;

  &:focus {
    border: 6px solid #feff98;
    border-top: none;
    outline: none;
  }
`

export const ToggleDetailsButton = styled(motion.button)`
  width: 100%;
  padding: .4rem;

  &:hover {
     background: #dedede97;
  }

  &:active {
     background: #92929287;
  }
`

export const TaskOptionsBar = styled.div`
  width: 250px;
  position: absolute;
  right: 120px;
  top: 40px;
  height: 40px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
`

export const ProjectSelect = styled.select`
  position: absolute;
  right: 210px;
  bottom: 0;
  width: 140px;
  & option {
    color: darkgrey;
  }
`