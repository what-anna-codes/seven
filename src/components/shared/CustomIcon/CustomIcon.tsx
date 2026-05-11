import { ButtonHTMLAttributes } from "react";
import { IconStyled } from "./CustomIconStyled";

interface Props {
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  name?: string;
  disabled?: boolean;
  onClick?: (p?: any) => void;
  path: string;
  style?: React.CSSProperties;
  size: number;
}

export const CustomIcon = ({
  style,
  type = "button",
  name,
  path,
  size,
  disabled = false,
  onClick,
}: Props) => {
  return (
    <IconStyled
      style={style}
      name={name}
      type={type}
      onClick={onClick}
      disabled={disabled}>
      <img src={path} width={size} height={size} />
    </IconStyled>
  );
};
