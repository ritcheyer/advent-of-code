import { parseLines } from '@/utils/parse';

// Which end of the ranking to read from
type Order = 'most' | 'least';
// One [id, count] entry from Object.entries(counts)
type Pair = [string, number];

/**
 * Multiplies together the three IDs that appear most (or least) often.
 * @param ids - One ID per entry, repeats included.
 * @param order - Whether to take the most common or the least common IDs.
 * @returns The product of the three IDs.
 */
function productOfThreeIds(ids: string[], order: Order): number {
  // Step 1 - Count the IDs
  const counts: Record<string, number> = {};

  for (const id of ids) {
    counts[id] = (counts[id] || 0) + 1;
  }

  // Step 2 - Decide sorting order
  const sortOrder =
    order === 'most' ? ([, a]: Pair, [, b]: Pair) => b - a : ([, a]: Pair, [, b]: Pair) => a - b;

  // Step 3 - Formatting and Mathing
  // Ties come out lowest ID first: number-like object keys list in ascending order, and sort is stable
  const product = Object.entries(counts)
    .sort(sortOrder)
    .slice(0, 3) // first three after ranking
    .map(([value]) => Number(value.trim())) // drop the count, turn the ID into a number
    .filter((num) => !Number.isNaN(num)) // skip anything that isn't a number
    .reduce((acc, num) => acc * num, 1); // starts at 1 so an empty list gives 1

  return product;
}

export function solveDay01Part1(input: string): number {
  return productOfThreeIds(parseLines(input), 'most');
}

export function solveDay01Part2(input: string): number {
  return productOfThreeIds(parseLines(input), 'least');
}
