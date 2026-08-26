import { Field } from "formik";
import styled from "styled-components";

export const StyledProjectCard = styled.div<{ $hex: string }>`
  width: 560px;
  min-height: 300px;
  height: fit-content;
  z-index: 1;
  position: absolute;
  top: 400px;
  left: calc(50% - 500px);
  padding: 2rem;
  color: #fafafa;
  background: ${({ $hex }) => $hex};
  transition: all .5s;
`;

export const ProjectTitle = styled(Field)`
  margin-bottom: 1rem;
  font-size: 3rem;
  font-weight: 700;
  color: #fafafa;
  background-color: transparent;
  border: none;
  border-bottom: 1px solid white;
  outline: none;
`;

export const ProjectDescription = styled(Field)`
  font-size: 1.2rem;
    transition: all .5s;

  line-height: 1.4;
  list-style: inside;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;
