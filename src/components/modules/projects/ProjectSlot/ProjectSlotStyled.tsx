import styled from "styled-components";

export const StyledProjectSlot = styled.div`
    width: 100px;
  overflow: hidden;
    border-radius: 1px;
    aspect-ratio: 1 / 1;
    height: auto;
    cursor: pointer;
    &:hover {
       filter: brightness(86%);
    }
    &:active {
filter: brightness(76%);
    }
`
