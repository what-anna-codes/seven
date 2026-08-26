import styled from "styled-components";
import { Form, Field } from "formik";
import { TaskWrapper } from "../Task/TaskStyles";

export const CreateTaskFormWrapper = styled(TaskWrapper)<{ $active?: string }>`
  padding: ${({ $active }) => ($active === "true" ? 0 : "1rem")};
  overflow: hidden;
  transition: all 0.6s;
  height: 40px;

  @media screen and (min-width: 600px) {
    padding: 0 2rem;
    max-width: 600px;
  }
`;

export const CreateTaskFormStyled = styled(Form)`
  display: flex;
  flex-direction: column;
  position: relative;
  border: 1px solid #2d0dba;
`;

export const NewTaskNameStyled = styled(Field)<{
  colour: string;
  completed: string;
}>`
  width: 100%;
  height: 36px;
  padding: 0.2rem 0.4rem;
  font-size: 1.4rem;
  background-color: ${({ colour, completed }) =>
    completed === 'true' ? colour : "white"};
`;
