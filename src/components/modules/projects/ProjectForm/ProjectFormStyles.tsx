import styled from "styled-components";
import { Form, Field } from "formik";

export const ProjectFormWrapper = styled.div`
  overflow: hidden;
  transition: all 0.6s;
  height: 200px;
  width: 550px;
  margin-top: 2rem;
  @media screen and (min-width: 600px) {
    padding: 0;
    max-width: 550px;
  }
`;

export const ProjectFormStyled = styled(Form)`
  display: flex;
  flex-direction: column;
  position: relative;
  /* border: 1px solid #2d0dba; */
`;

export const ProjectNameStyled = styled(Field)<{
  colour: string;
}>`
  width: 100%;
  height: 36px;
  padding: 0.2rem 0.4rem;
  font-size: 1.4rem;
  background-color: ${({ colour }) => colour || "white"};

`;

export const ProjectDescriptionStyled = styled(Field)`
  width: 90%;
  height: fit-content;
  min-height: 100px;
  padding: 0.2rem 0.4rem;
  border-bottom: 1px solid #000;
`;
