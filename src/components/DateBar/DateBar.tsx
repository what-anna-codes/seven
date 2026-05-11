import { DateTime } from "luxon";
import { DateBarStyled } from "./DateBarStyled";
import { CustomIcon } from "../shared/CustomIcon/CustomIcon";

export default function CurrentDate({
  day,
  setDay,
}: {
  day: DateTime;
  setDay: (day: DateTime) => void;
}) {
  if (!day) return null;

  const subtract = () => {
    const newDate = day?.minus({ days: 1 });
    setDay(newDate);
  };

  const add = () => {
    const newDate = day?.plus({ days: 1 });
    setDay(newDate);
  };

  return (
    <DateBarStyled>
      <CustomIcon
        size={64}
        path="/icons/chevron-left.png"
        key="previous_button"
        onClick={subtract}
      />
      <span>
        {day.setLocale("pl").toLocaleString({ month: "long", day: "numeric" })}
      </span>
      <CustomIcon
        style={{ strokeColor: "white", transform: "rotate(180deg)" }}
        size={64}
        path="/icons/chevron-left.png"
        key="next_button"
        onClick={add}
      />
    </DateBarStyled>
  );
}
