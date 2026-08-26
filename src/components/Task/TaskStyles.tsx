import styled from "styled-components";
import { Form, Field } from "formik";
import { motion } from "motion/react";

export const TaskWrapper = styled.div<{ $active: string }>`
  padding: ${({ $active }) => ($active === "true" ? ".4rem" : 0)};
  overflow: hidden;
  width: 100%;
  transition: all 0.6s;
  height: ${({ $active }) => ($active === "true" ? "auto" : 0)};
  @media screen and (min-width: 600px) {
    /* padding-left: 2rem; */
    /* padding-right: 2rem; */
  }
`;

export const TaskStyled = styled(Form)`
  width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
`;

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
`;

export const TaskNameStyled = styled(Field)<{
  colour: string;
  completed: string;
}>`
  width: 100%;
  height: 36px;
  padding: 0.2rem 0.4rem;
  background-color: ${({ colour, completed }) =>
    completed === "true" ? colour : "#fff"};
  filter: ${({ completed }) =>
    completed === "true"
      ? "sepia(10%) hue-rotate(10deg) brightness(110%)"
      : "none"};
  font-family: var(--font-geist-mono);
  font-size: 1.2rem;
  font-weight: 400;
  transition: all 0.5s;
  outline: 2px solid transparent;
  border: none;

  &:focus {
    border-radius: 6px;
    border: none;
    outline: ${({ colour, completed }) =>
      completed ? `2px solid ${colour}` : "4px solid #fff"};
  }
`;

export const TaskShortNotesWrapper = styled(motion.div)`
  height: 0;
  transition: all 1s;
  box-sizing: border-box;
  margin-bottom: 0.4rem;
  display: flex;
  flex-direction: column;
  overflow: auto;
  position: relative;
`;

export const TaskShortNotesStyled = styled(Field)`
  width: 100%;
  overflow: auto;
  font-size: 1rem;
  line-height: 1.3rem;
  height: calc(100% - 40px);
  z-index: 3;
  padding: 0.4rem 0.8rem;
  border: 6px solid transparent;
  border-top: none;
  outline: none;
  border-radius: 0 0 10px 10px;
  background-color: transparent;
  transition: all 0.5s;
  font-weight: 300;

  &:focus {
    border: 6px solid #c6c6c5;
    border-top: none;
    background-color: #8f8f8d79;
    outline: none;
  }
`;

export const ToggleDetailsButton = styled(motion.button)`
  width: 80px;
  font-size: 0.8rem;
  padding: 0.2rem;

  &:hover {
    background: #dedede97;
  }

  &:active {
    background: #92929287;
  }
`;

export const TaskOptionsBar = styled.div`
  width: 350px;
  position: absolute;
  right: 120px;
  bottom: 0px;
  height: 40px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
`;

export const ProjectSelect = styled.select`
  position: absolute;
  right: 210px;
  z-index: 1000;
  bottom: 0;
  width: 140px;
  & option {
    color: darkgrey;
  }
`;
