import styled from "styled-components"

export const StyledAreasPanel = styled.div`
  height: 100%;
  width: min(300px, 30vh);
  
  display: flex;
  flex-direction: column;
   filter: saturate(120%) hue-rotate(10deg) brightness(110%);
     
  @media (min-width: 800px) and (orientation: landscape) {
    flex-direction: row;
width: 100vw;
height: auto;
aspect: 7 / 1;
  }
`

export const StyledArea = styled.div<{$hex: string}>`
  background-color: ${({$hex}) => $hex};
 width: calc(100vw / 7);
      height: auto;
  aspect-ratio: 1 / 1;
  display: flex;
   flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;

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