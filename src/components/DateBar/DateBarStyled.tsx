import styled from "styled-components";

export const DateBarStyled = styled.div`
  color: #2b2b2c;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0.5rem auto 0;
  border-radius: 1.5rem;
  z-index: 10;
  font-size: 1.7rem;
  width: 100%;
  letter-spacing: 0.04rem;

  & span {
    font-family: "Geist Mono";
    text-align: center;
  }

  @media screen and (min-width: 332px) {
    padding: 0;
    max-width: 300px;
  }
`;

