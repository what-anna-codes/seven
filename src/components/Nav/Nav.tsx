import { DateTime } from "luxon";
import { NavWrapper } from "./NavStyled";

export default function Nav({ day }: { day: DateTime }) {
    return (
        <NavWrapper>

            <p>{day.setLocale('pl').toLocaleString({month: 'long', day: 'numeric'})}</p>
        </NavWrapper>
    )
}