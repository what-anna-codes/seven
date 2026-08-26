import { DateTime } from 'luxon';

export default function CurrentDate() {
    let today = DateTime.now();
    const formattedToday = today.setLocale('pl').toLocaleString({month: 'long', day: 'numeric'});
    return <div>{formattedToday}</div>
}