import styled from "styled-components";

export const IconStyled = styled.button`
  display: flex;
  &:hover {
    filter: saturate(150%);
  }
  background-color: transparent;
  cursor: pointer;
  align-items: center;
  justify-content: center;
`;
