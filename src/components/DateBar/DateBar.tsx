import { useState } from 'react';
import { DateTime } from 'luxon';
import Button from '../shared/Button/Button';
import { DateBarStyles } from './DateBarStyled';

export default function CurrentDate({ day, setDay }: { day: DateTime; setDay: (day: DateTime) => void }) {

  if (!day) return null;

  const subtract = () => {
      const newDate = day?.minus({days: 1});
      setDay(newDate);
  }

  const add = () => {
      const newDate = day?.plus({days: 1});
      setDay(newDate);
  }

  return (
    <DateBarStyles>
      <Button key="previous_button" label="<<" onClick={subtract} />
        {day.setLocale('pl').toLocaleString({month: 'long', day: 'numeric'})}
      <Button key="next_button" label=">>" onClick={add} />
    </DateBarStyles>
  )
}