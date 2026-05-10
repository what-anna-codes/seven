import { ButtonHTMLAttributes } from "react";
import { IconStyled } from "./CustomIconStyled";

interface Props {
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"]
  name?: string;
  disabled?: boolean;
  onClick?: (p?: any) => void;
  path: string;
  size: number;
}

export const CustomIcon = ({ type = "button", name, path, size, disabled = false, onClick }: Props) => {
  return (
  <IconStyled name={name} type={type} onClick={onClick} disabled={disabled}>
    <img src={path} width={size} height={size} />
  </IconStyled>
);
}
