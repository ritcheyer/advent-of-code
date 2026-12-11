import type { Registry } from './registry';

export interface Results {
  part1: string;
  part2: string;
  part1Correct?: boolean;
  part2Correct?: boolean;
  missingInput?: boolean;
  // True when the example has no expected answers to check against
  noExpected?: boolean;
}

/**
 * Runs both parts of a day's solution on its example or real input.
 * @param registry - Where to look up the solution, input, and expected answers.
 * @param year - The puzzle year.
 * @param day - The puzzle day.
 * @param useExample - Whether to run on the example input instead of the real one.
 * @returns The answers, or undefined when the day has no solution.
 */
export function runDay(
  registry: Registry,
  year: number,
  day: number,
  useExample: boolean,
): Results | undefined {
  const solution = registry.getSolution(year, day);
  if (!solution) return undefined;

  // Inputs are not committed, so they may not have been fetched yet
  if (
    !registry.hasInput(year, day, useExample, 1) ||
    !registry.hasInput(year, day, useExample, 2)
  ) {
    return { part1: '-', part2: '-', missingInput: true };
  }

  // Each part gets its own example when the day has one; the real input is the same for both
  const input1 = registry.getInput(year, day, useExample, 1);
  const input2 = registry.getInput(year, day, useExample, 2);

  try {
    const part1 = String(solution.part1(input1));
    const part2 = String(solution.part2(input2));

    // Check against expected example answers
    let part1Correct: boolean | undefined;
    let part2Correct: boolean | undefined;
    let noExpected = false;

    if (useExample) {
      const expected = registry.getExpected(year, day);
      if (expected.part1 !== undefined) {
        part1Correct = part1 === String(expected.part1);
      }
      if (expected.part2 !== undefined) {
        part2Correct = part2 === String(expected.part2);
      }
      noExpected = expected.part1 === undefined && expected.part2 === undefined;
    }

    return { part1, part2, part1Correct, part2Correct, noExpected };
  } catch {
    return { part1: 'Error', part2: 'Error' };
  }
}
