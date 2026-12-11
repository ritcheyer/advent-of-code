import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export type PartResult =
  | { status: 'ok'; got: string }
  | { status: 'unchecked'; got: string }
  | { status: 'wrong'; got: string; expected: string }
  | { status: 'crash'; error: string };

export interface DayResult {
  year: string;
  day: string;
  skipped?: 'no solution' | 'no example';
  part1?: PartResult;
  part2?: PartResult;
}

type Exports = Record<string, unknown>;

/**
 * Runs a function with console.log silenced, so a solution's debug output does not bury the report.
 * @param run - The function to run.
 * @returns Whatever the function returns; console.log is restored even if it throws.
 */
function silenced<T>(run: () => T): T {
  const original = console.log;
  console.log = () => {};
  try {
    return run();
  } finally {
    console.log = original;
  }
}

/**
 * Runs one part of a day on the example it would use in the app and compares it with the expected answer.
 * @param solution - The day's solution module.
 * @param example - The day's example module.
 * @param day - The two-digit day, e.g. "03".
 * @param part - Which part to run.
 * @returns The outcome for that part.
 */
function runPart(solution: Exports, example: Exports, day: string, part: 1 | 2): PartResult {
  const name = `solveDay${day}Part${part}`;
  const solve = solution[name];
  if (typeof solve !== 'function') return { status: 'crash', error: `${name} is not exported` };

  // Part 2 runs on its own example when the day has one
  const part2Example = example.part2Example;
  const input =
    part === 2 && typeof part2Example === 'string' && part2Example ? part2Example : example.example;

  let got: string;
  try {
    got = String(silenced(() => solve(input)));
  } catch (error) {
    return { status: 'crash', error: error instanceof Error ? error.message : String(error) };
  }

  const expected = (example.expected as Record<string, unknown> | undefined)?.[`part${part}`];
  if (expected === undefined) return { status: 'unchecked', got };
  return got === String(expected)
    ? { status: 'ok', got }
    : { status: 'wrong', got, expected: String(expected) };
}

/**
 * Runs every day under a years folder on its example and compares the answers with the expected ones.
 * Days without a solution or without a local example.ts are skipped, because examples are gitignored.
 * @param root - The folder that holds one folder per year.
 * @param filter - Limits the check to one year, or to one day of that year.
 * @returns One result per day, ordered by year and then by day.
 */
export async function checkExamples(
  root: string,
  filter: { year?: number; day?: number } = {},
): Promise<DayResult[]> {
  const results: DayResult[] = [];

  const years = readdirSync(root)
    .filter((year) => /^\d{4}$/.test(year))
    .filter((year) => filter.year === undefined || Number(year) === filter.year)
    .sort();

  for (const year of years) {
    const days = readdirSync(join(root, year))
      .filter((day) => /^day\d{2}$/.test(day))
      .filter((day) => filter.day === undefined || Number(day.slice(3)) === filter.day)
      .sort();

    for (const day of days) {
      const dir = join(root, year, day);
      const solutionPath = join(dir, 'solution.ts');
      const examplePath = join(dir, 'example.ts');

      if (!existsSync(solutionPath)) {
        results.push({ year, day, skipped: 'no solution' });
        continue;
      }
      if (!existsSync(examplePath)) {
        results.push({ year, day, skipped: 'no example' });
        continue;
      }

      try {
        const solution = (await import(pathToFileURL(solutionPath).href)) as Exports;
        const example = (await import(pathToFileURL(examplePath).href)) as Exports;
        const number = day.slice(3);
        results.push({
          year,
          day,
          part1: runPart(solution, example, number, 1),
          part2: runPart(solution, example, number, 2),
        });
      } catch (error) {
        const crash: PartResult = {
          status: 'crash',
          error: error instanceof Error ? error.message : String(error),
        };
        results.push({ year, day, part1: crash, part2: crash });
      }
    }
  }

  return results;
}

/**
 * Describes one part's outcome in a few words.
 * @param part - The outcome, or undefined when the part was not run.
 * @returns A short phrase such as "11 OK" or "0 WRONG (expected 7)".
 */
function describePart(part: PartResult | undefined): string {
  if (!part) return '-';
  if (part.status === 'ok') return `${part.got} OK`;
  if (part.status === 'unchecked') return `${part.got} (no expected)`;
  if (part.status === 'wrong') return `${part.got} WRONG (expected ${part.expected})`;
  return `CRASH (${part.error})`;
}

/**
 * Formats one day's result as a single line for the report.
 * @param result - The day's result.
 * @returns A line such as "2025 day10  P1 0 WRONG (expected 7) | P2 0 (no expected)".
 */
export function formatResult(result: DayResult): string {
  const label = `${result.year} ${result.day}`;
  if (result.skipped === 'no example') return `${label}  skipped (no example.ts locally)`;
  if (result.skipped === 'no solution') return `${label}  skipped (no solution.ts)`;
  return `${label}  P1 ${describePart(result.part1)} | P2 ${describePart(result.part2)}`;
}

/**
 * Tells whether any day has a wrong answer or a crash. Unchecked parts and skipped days are not failures.
 * @param results - The results to look through.
 * @returns True when at least one part is wrong or crashed.
 */
export function hasFailures(results: DayResult[]): boolean {
  return results.some((result) =>
    [result.part1, result.part2].some(
      (part) => part?.status === 'wrong' || part?.status === 'crash',
    ),
  );
}
