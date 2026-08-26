import styled from "styled-components";

export const StyledProjectlist = styled.div`
   display: grid;
   grid-auto-flow: column;
   grid-template-columns: repeat(7, 100px);
   grid-template-rows: repeat(3, 100px);
  border: 1px solid #fff;
  gap: 5px;
  z-index: 10;
  box-shadow: rgba(255, 255, 255, 0.2) 0px 1px 1px 0px inset, rgba(255, 255, 255, 0.25) 0px 50px 500px 600px, rgba(255, 255, 255, 0.83) 0px -120px 160px 100px;
  
`
