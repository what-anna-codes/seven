import type { ButtonHTMLAttributes } from 'react';
import { ButtonStyled } from './ButtonStyles'
import { CSSProperties } from 'styled-components';

export default function Button({
  onClick,
  label,
  type,
  style
}: {
  onClick: () => void;
  label: string;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
  style?: CSSProperties
}) {
  return <ButtonStyled style={style} type={type} onClick={onClick}>{label}</ButtonStyled>;
}
