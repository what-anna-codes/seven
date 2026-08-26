import styled, { css } from "styled-components";

export const Interjamb = styled.div<{ $zIndex: number }>`
  position: absolute;
  z-index: ${({ $zIndex }) => $zIndex};
  width: ${({ theme: { puzzle: { interjambSize }} }) => interjambSize - 2 + "px"};
  height: ${({ theme: { puzzle: { interjambSize }} })  => interjambSize - 2 + "px"};
  border: 3px solid rgba(255, 255, 255, 0.95);
  border-radius: 17px 16px 18px 16px;

  @media (min-width: 900px) {
    border-width: 2px;
    width: ${({ theme: { puzzle: { interjambSize }} }) => interjambSize + "px"};
    height: ${({ theme: { puzzle: { interjambSize }} })  => interjambSize + "px"};
  }
`;

export const Cutout = styled.div<{ $zIndex: number, $hex: string }>`
  width: 30px;
  height: 30px;

  /* --card-color: ${({$hex}) => $hex};
  z-index: ${({ $zIndex}) => $zIndex + 100};
  --big-circle-r: 30px;
  --circle-r: 16px;
  --circle-d: calc(var(--circle-r) * 2);
  --circles-space: calc(var(--big-circle-r));
  background:Big Circle Cutout radial-gradient(
    circle at 50% 100%,
    blueviolet var(--big-circle-r),
    var(--card-color) calc(var(--big-circle-r) + 1px)) 0px 0px / 100% 100% no-repeat,
    100% var(--circles-space) / var(--circle-d) var(--circle-d) no-repeat; */
`

export const PuzzleLabel = styled.div<{$zIndex: number}>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: .6rem;
  word-break: break-word;
  text-align: center;
  width: ${({ theme: { puzzle: { pieceWidth } } }) => pieceWidth - 6  + "px"};
  height: ${({ theme: { puzzle: { pieceHeight } }}) => pieceHeight - 6 + "px"};
  z-index: ${({ $zIndex }) => $zIndex + 3};
  position: absolute;
  color: #fff;
  font-family: "Sen", sans-serif;

  font-weight: 300;
  font-size: .9rem;
  line-height: 1rem;
  text-transform: uppercase;

  @media (min-width: 900px) {
    transform: rotate(90deg);
    width: 100px;
    height: 100px;
  }
`;


export const TopElement = styled(Interjamb)<{$zIndex: number}>`
  left: calc(50% - 15px);
  top: -16px;
  // z-index: ${({ $zIndex }) => $zIndex - 1};
`;

export const RightElement = styled(Interjamb)`
  top: calc(50% - 15px);
  right: -16px;
`

export const BottomElement = styled(Interjamb)<{$zIndex: number}>`
  left: calc(50% - 15px);
  bottom: -16px;
  // z-index: ${({ $zIndex }) => $zIndex};
`

export const LeftElement = styled(Interjamb)`
  left: -16px;
  top: calc(50% - 15px);
`;


export const PuzzlePiece = styled.div<{
  $active: boolean;
  $hex: string;
  $zIndex: number;
  $row: number;
}>`
  ${({ theme: { media, puzzle: { pieceHeight, pieceWidth } } }) => css`
    /* width: ${`max(${pieceWidth} + "px", 30%)`}; */
    width: ${pieceWidth + "px"};
    height: ${pieceHeight + "px"};
    @media (${media.l}) {
      width: 100px;
      height: 100px;
     }
  `}
background: transparent;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  /* --card-color: ${({$hex}) => $hex};
  --big-circle-r: 30px;
  --circle-r: 16px;
  --circle-d: calc(var(--circle-r) * 2);
  --circles-space: calc(var(--big-circle-r)); */
  /* background: radial-gradient(
    circle at 50% 100%,
    blue var(--big-circle-r),
    var(--card-color) calc(var(--big-circle-r) + 1px)) 0px 0px / 100% 100% no-repeat,
    100% var(--circles-space) / var(--circle-d) var(--circle-d) no-repeat; */
    /* clip-path: polygon(5% 10%, 27% 3%, 94% 25%, 84% 98%, 39% 98%, 11% 98%, 4% 66%, 4% 34%); */
    border-radius: 1.5rem;

  transition: all .5s;
  cursor: pointer;
  border: 3px solid #fff;
z-index: ${({$zIndex}) => $zIndex};
  &, & ${PuzzleLabel}, & ${Interjamb} {
    transition: all .5s;
    background-color: ${({ $hex }) => $hex};
    filter: ${({ $row, $active }) => `saturate(${$active ? 130 : 80}%) brightness(${($row * 8) + 92}%)`};
    border-color: ${({$active, $hex}) => $active ? $hex : "#fff"};
  }

  &, & ${PuzzleLabel} {
    border-radius: 1.1rem;
  }
`;
