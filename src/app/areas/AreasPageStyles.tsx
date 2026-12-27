"use client"

import styled from "styled-components"

export const StyledHeader = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
    width: 100%;
   padding: 5rem 3rem;
`



export const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  width: 100%;
`
