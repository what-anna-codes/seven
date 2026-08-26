import { RAINBOW } from "@/utils/colours";
import { PieceProperties } from "./PuzzleGridTypes";

// source: https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle#The_modern_algorithm
function shuffleArray(array: number[]) {
  for (let i = array.length - 1; i >= 1; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

const getZIndexes = (count: number) => {
  const indexes = [...new Array(count)].map((_, i) => (i + 1) * 20);
  return shuffleArray(indexes);
};

const getZIndexGrid = (colCount: number) => {
  const indexes = getZIndexes(colCount * 7);
  return [...new Array(7)].map((_, i) =>
    indexes.slice(i * colCount, i * colCount + colCount)
  );
};

export const createGrid = ({ colCount }: { colCount: number }) => {
  const zIndexGrid = getZIndexGrid(colCount);
  const grid = new Array(7).fill(new Array(colCount).fill([]));
  return grid.map((row, rowIndex: number): PieceProperties[] =>
    row.map((_: [], colIndex: number) => {
      const cellIndex = rowIndex * colCount + colIndex;
      const zIndex = zIndexGrid[rowIndex][colIndex];
      return {
        index: cellIndex,
        row: rowIndex,
        col: colIndex,
        colour: RAINBOW[rowIndex].name,
        zIndex,
        interjambs: {
          top:
            rowIndex > 0
              ? zIndexGrid[rowIndex - 1][colIndex] < zIndex
              : "border",
          bottom:
            rowIndex < 6
              ? zIndexGrid[rowIndex + 1][colIndex] < zIndex
              : "border",
          left:
            colIndex > 0
              ? zIndexGrid[rowIndex][colIndex - 1] < zIndex
              : "border",
          right:
            colIndex < colCount - 1
              ? zIndexGrid[rowIndex][colIndex + 1] < zIndex
              : "border",
        },
      };
    })
  );
};
