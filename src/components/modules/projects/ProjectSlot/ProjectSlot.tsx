import { StyledProjectSlot } from "./ProjectSlotStyled";

export default function ProjectSlot({ onClick, data, id, colour }: any) {
  return (
    <StyledProjectSlot
      onClick={onClick}
      style={{ backgroundColor: colour || "gray" }}>
      {data?.title || <button>add</button>}
    </StyledProjectSlot>
  );
}
