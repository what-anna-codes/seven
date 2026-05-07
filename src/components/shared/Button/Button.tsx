import { ButtonStyled } from './ButtonStyles'

export default function Button({
  onClick,
  label,
}: {
  onClick: () => void;
  label: string;
}) {
  return <ButtonStyled onClick={onClick}>{label}</ButtonStyled>;
}
