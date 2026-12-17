import { parseGrid } from '@/utils/parse';

/**
 * Counts the grid-aligned squares whose four corners are all trees.
 * For each row, it tries every pair of columns (left, right) as a square's top edge.
 * The distance between them is the side length, so the bottom corners sit that many rows down.
 * Each square has exactly one top edge, so it is counted once.
 * @param input - The map, one row per line, with `#` for a tree and `.` for ground.
 * @returns The number of squares.
 */
export function solveDay03Part1(input: string): number {
  const grid = parseGrid(input);

  let totalForests = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let leftIdx = 0; leftIdx < grid[row].length; leftIdx++) {
      for (let rightIdx = leftIdx + 1; rightIdx < grid[row].length; rightIdx++) {
        // the distance between the two columns is the side length,
        // so the bottom corners are that many rows below this one
        const bottomIdx = rightIdx - leftIdx + row;

        // set the corners
        const [topLeft, topRight, bottomLeft, bottomRight] = [
          grid[row][leftIdx],
          grid[row][rightIdx],

          // `?.` is optional chaining to check if bottomIdx exists
          grid[bottomIdx]?.[leftIdx],
          grid[bottomIdx]?.[rightIdx],
        ];

        // check if each corner has a tree
        const isValidForest = [topLeft, topRight, bottomLeft, bottomRight].every(
          (cell) => cell === '#',
        );

        if (isValidForest) totalForests++;
      }
    }
  }

  return totalForests;
}

/**
 * Counts the squares, at any rotation, whose four corners are all trees.
 * Every ordered pair of trees is tried as one side of a square. Turning that side a quarter turn gives
 * the move from each of its ends to the other two corners, and both must also be trees.
 * A square is found once from each of its sides, so each one is stored as a sorted key in a Set.
 * @param input - The map, one row per line, with `#` for a tree and `.` for ground.
 * @returns The number of distinct squares.
 */
export function solveDay03Part2(input: string): number {
  const grid = parseGrid(input);
  const seenForests = new Set<string>();

  // loop over the array of rows in the grid
  for (let row1 = 0; row1 < grid.length; row1++) {
    // loop over each item in the row
    for (let col1 = 0; col1 < grid[row1].length; col1++) {
      // return early if not a tree
      if (grid[row1]?.[col1] !== '#') continue;

      const tree1Idx = `${row1} ${col1}`;

      // now find the next tree (#)
      for (let row2 = 0; row2 < grid.length; row2++) {
        for (let col2 = 0; col2 < grid[row2].length; col2++) {
          // return early if not a tree
          if (grid[row2]?.[col2] !== '#') continue;

          // skip tree 1 bc we already found it
          if (row2 === row1 && col2 === col1) continue;

          // time for corner math to find corners 3 and 4
          // the move from tree 1 to tree 2, turned a quarter turn, is the move to each other corner
          const dRow = row2 - row1;
          const dCol = col2 - col1;

          const tree2Idx = `${row2} ${col2}`;
          const tree3Idx = `${row2 + dCol} ${col2 - dRow}`;
          const tree4Idx = `${row1 + dCol} ${col1 - dRow}`;

          // `?.` is optional chaining, so a corner off the grid reads as not a tree
          const cell3 = grid[row2 + dCol]?.[col2 - dRow];
          const cell4 = grid[row1 + dCol]?.[col1 - dRow];

          // check if each corner has a tree
          const isValidForest = [cell3, cell4].every((cell) => cell === '#');

          if (isValidForest) {
            // The key needs the four coordinates, sorted, then joined.
            const sorted = [tree1Idx, tree2Idx, tree3Idx, tree4Idx].sort().join('|');

            seenForests.add(sorted);
          }
        }
      }
    }
  }

  return seenForests.size;
}
