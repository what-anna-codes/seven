"use client"

import styled from "styled-components"

export const StyledAreasPanel = styled.div`
  height: min-content;
width: 100%;
 gap: 10px;
 padding: 30px 10px;
  display: flex;
  flex-direction: column;
   filter: saturate(120%) hue-rotate(10deg) brightness(110%);
    
  @media (min-width: 800px) and (orientation: landscape) {
    flex-direction: row;
 margin: 0;
 justify-content: flex-start;
height: fit-content;


  }
`

export const StyledArea = styled.div<{$hex: string}>`

position: relative;
border-radius: 1rem;
height:  calc(100vh / 7 - 20px);
display: flex;
container-name: goalbox;
container-type: inline-size;
flex-grow: 0; 
flex-direction: column;
align-items: center;
justify-content: center;
gap: 1rem;
z-index: 200;
padding: 10px;
width: 100%;
border-color: ${({$hex}) => $hex};
border-width: 5px;
border-style: solid;
opacity: 1;
color: white;
@media (min-width: 800px) and (orientation: landscape) {
  border-radius: 50%;
 width: 10cqw;
      height: calc(100cqw / 7 - 20px);
      height: 10cqw;
     overflow: hidden;
      //  border-radius: 1rem;
padding: 10px;
  aspect-ratio: 1 / 1;
  margin-bottom: 10rem;
}
  &:before {
  content: "";
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: 0;
  opacity: 0.7;
  background-color: ${({$hex}) => $hex};}
}

`

export const LargeCreateButton = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-grow: 1;
   flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  opacity: 0.4;
`


export const SmallDeleteButton = styled.button`
  width: fit-content;
  height: 3rem;
  display: flex;

`