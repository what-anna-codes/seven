export type Interjamb = true | false | "border";
export interface PieceProperties {
  index: number;
  row: number;
  col: number;
  colour: string;
  zIndex: number;
  interjambs: {
    top: Interjamb;
    bottom: Interjamb;
    left: Interjamb;
    right: Interjamb;
  };
}
