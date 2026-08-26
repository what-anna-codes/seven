import { ExpandedProject } from "@/components/ProjectsGrid/ProjectsGridTypes";
import { PieceProperties } from "../PuzzleGridTypes";
import {
  BottomElement,
  Cutout,
  LeftElement,
  PuzzleLabel,
  PuzzlePiece,
  RightElement,
  TopElement,
} from "./PieceStyles";
import { COLOURS_MAP } from "@/utils/colours";

interface Props {
  properties: PieceProperties;
  active: boolean;
  onClick: () => void;
  data: ExpandedProject;
}

export const Piece = ({ properties, data, active, onClick }: Props) => {
  const {
    index,
    row,
    col,
    zIndex,
    colour,
    interjambs: { top, bottom, left, right },
  } = properties;
  const gridRow = row + 1;
  const gridColumn = col + 1;
  const interjambZIndex = zIndex;
  return (
    <PuzzlePiece
      key={`piece-${index}`}
      id={`piece-id-${index}`}
      $hex={COLOURS_MAP[colour].hex}
      $zIndex={zIndex}
      onClick={onClick}
      $active={active}
      $row={gridColumn}
      style={{ gridRow, gridColumn }}
    >
      {/* <div data-path={'M 0.843153,5.28704 V 14.934 c 2.339837,-0.0897 4.219856,2.48745 3.406623,4.68845 -0.439545,1.45038 -1.895394,2.49828 -3.406623,2.47649 v 9.64644 h 9.646957 c -0.08969,-2.33971 2.487349,-4.21993 4.688274,-3.40652 1.450219,0.43967 2.497932,1.89542 2.476148,3.40652 h 9.646954 v -9.64644 c -2.339959,0.0897 -4.219997,-2.48771 -3.406524,-4.68874 0.439642,-1.45025 1.895403,-2.49799 3.406524,-2.4762 V 5.28704 h -9.646954 c 0.09006,2.33994 -2.487242,4.22059 -4.688373,3.407 C 11.515812,8.2543 10.468095,6.79828 10.49011,5.28704 Z m 21.46888,10.26658'}/> */}
      <PuzzleLabel $zIndex={zIndex + 2}>{data.title}</PuzzleLabel>
      {top === true && <TopElement $zIndex={interjambZIndex} />}
      {left === true && <LeftElement $zIndex={interjambZIndex} />}
      {/* {bottom === true ?
        <BottomElement $zIndex={interjambZIndex} />
      : <Cutout />} */}
      {bottom === true && <BottomElement $zIndex={interjambZIndex + 5} />}

      {/* {bottom === true && <Cutout $hex={COLOURS_MAP[colour].hex} $zIndex={zIndex + 30} />} */}
      {right === true && <RightElement $zIndex={interjambZIndex + 5} />}
    <PuzzleLabel $zIndex={zIndex + 2}>{data.title}</PuzzleLabel>

    </PuzzlePiece>
  );
};
