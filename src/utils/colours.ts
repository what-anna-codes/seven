
export enum ColoursEnum {
    Red = "red",
    Orange = "orange",
    Yellow = "yellow",
    Green = "green",
    Blue = "blue",
    Navy = "navy",
    Violet = "violet",
}

export const COLOURS_DATA = [
    { name: ColoursEnum.Red, hex: "#DC5341", rgb: [220, 83, 65] },
    { name: ColoursEnum.Orange, hex: "#f5a85b", rgb: [245, 127, 91] },
    { name: ColoursEnum.Yellow, hex: "#FACA78", rgb: [250, 202, 120] },
    { name: ColoursEnum.Green, hex: "#a5d25c", rgb: [174, 184, 98] },
    { name: ColoursEnum.Blue, hex: "#68C7C1", rgb: [104, 199, 193] },
    { name: ColoursEnum.Navy, hex: "#1e86a0", rgb: [24, 107, 128] },
    { name: ColoursEnum.Violet, hex: "#A47EC6", rgb: [164, 126, 198] },
];

export const RAINBOW = [
  { name: ColoursEnum.Red, hex: "#FF4500", rgb: [255, 69, 0]},
  { name: ColoursEnum.Orange, hex: "#F49306", rgb: [244, 147, 6]},
  { name: ColoursEnum.Yellow, hex: "#F9B40E", rgb: [249, 180, 14]},
  { name: ColoursEnum.Green, hex: "#A5C033", rgb: [165, 192, 51]},
  { name: ColoursEnum.Blue, hex: "#44A49A", rgb: [68, 164, 154]},
  { name: ColoursEnum.Navy, hex: "#3869a8", rgb: [56, 105, 168]},
  { name: ColoursEnum.Violet, hex: "#9840BB", rgb: [152, 64, 187]},
]

export const RAINBOW_NAMES = RAINBOW.map(colour => colour.name);
