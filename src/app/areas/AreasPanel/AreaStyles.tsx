"use client"

import styled from "styled-components";
import { StyledArea } from "./AreasPanelStyles";


export const StyledCreateAreaInputCnt = styled.div`
  width: 88cqw;
   transition: all 0.5s;
   height: 88%;
   flex-grow: 0;
    word-break: break-word;
   display: flex;
  justify-content: center;
   align-items: center;
     border-radius: 1rem;

     flex-shrink: 0;
     padding: 0.5rem;
transition: all 0.5s;
transition-delay: 0.1s;
vertical-align: middle;
 border: 2px dashed white;
  font-size: 1.4rem;
opacity: 0.8;
background: rgba(255, 255, 255, 0.2);
   text-align: center;
   letter-spacing: 0.04rem;
  &:focus {
background: rgba(255, 255, 255, 0.6);
  opacity: 1;
   outline: none;

   }

    @media (min-width: 800px) and (orientation: landscape) {
   border-radius: 50%;
  }
 
   `
export const SubmittoButton = styled.button`
padding: 0.2rem 0.5rem;
font-size: 1.1rem;
z-index: 10000;
`

export const ProjectArea = styled(StyledArea)`
  height: 7cqw;
  width: 10cqw;
  
// width: 20cqw;
min-width: fit-content;
   border-radius: 0.5rem;
  
  padding: 1rem;
  word-break: break-none;
  letter-spacing: 0.01rem;
  font-size: 1.2rem;
  font-weight: 700;
  color: rgba(50, 50, 50, 0.5);
  text-align: center;
  filter: brightness(90%);
`

export const StyledCreateAreaInput = styled.textarea`
   width: 90%;
   transition: all 0.5s;
   height: fit-content;
   border: 2px dashed white;
   font-size: 1.3rem;

   text-align: center;
   letter-spacing: 0.02rem;
   border-radius: 1rem;
   opacity: 0.4;
   &:focus {
   width: 90%;
   height: fit-content;
  opacity: 0.6;
   outline: none;

   }
`

export const StyledSpan = styled.span`
 font-size: 1.4rem;
   letter-spacing: 0.1rem;
  opacity: 0.4;
  font-weight: 600;
`