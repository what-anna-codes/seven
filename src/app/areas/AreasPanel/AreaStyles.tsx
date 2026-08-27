import styled from "styled-components";

export const StyledCreateAreaInput = styled.input`
   width: 50%;
   height: auto;
   aspect-ratio: 1 / 1;
   border: 2px dashed gray;
   font-size: 2rem;
   letter-spacing: 0.1rem;
   border-radius: 1rem;
   &:focus {
   width: 100%;
   aspect-ratio: 2 / 1;
   
   }
`