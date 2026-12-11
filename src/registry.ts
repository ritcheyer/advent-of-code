/** Lazy loaders keyed by path relative to years/, e.g. './2025/day01/solution.ts'. */
export type ModuleMap = Record<string, () => unknown>;

export interface ExpectedAnswers {
  part1?: number | string;
  part2?: number | string;
}

export interface DaySolution {
  part1: (input: string) => number | string;
  part2: (input: string) => number | string;
}

export type Part = 1 | 2;

export interface Registry {
  getYears(): number[];
  getDays(year: number): number[];
  getSolution(year: number, day: number): DaySolution | undefined;
  getInput(year: number, day: number, useExample: boolean, part?: Part): string;
  hasInput(year: number, day: number, useExample: boolean, part?: Part): boolean;
  getExpected(year: number, day: number): ExpectedAnswers;
}

const KEY_PATTERN = /^\.\/(\d{4})\/day(\d{2})\//;

type Index = Map<string, () => unknown>;

const indexKey = (year: number, day: number) => `${year}/${day}`;

function buildIndex(modules: ModuleMap): Index {
  const index: Index = new Map();
  for (const [key, load] of Object.entries(modules)) {
    const match = KEY_PATTERN.exec(key);
    if (match) index.set(indexKey(Number(match[1]), Number(match[2])), load);
  }
  return index;
}

function loadExports(index: Index, year: number, day: number): Record<string, unknown> {
  const load = index.get(indexKey(year, day));
  return load ? (load() as Record<string, unknown>) : {};
}

/**
 * Builds a registry over the solution, input, and example modules found under years/.
 * @param modules - Lazy module loaders for each kind of per-day file.
 * @returns Lookup functions keyed by year and day.
 */
export function createRegistry(modules: {
  solutions: ModuleMap;
  inputs: ModuleMap;
  examples: ModuleMap;
}): Registry {
  const solutions = buildIndex(modules.solutions);
  const inputs = buildIndex(modules.inputs);
  const examples = buildIndex(modules.examples);

  const yearOf = (key: string) => Number(key.split('/')[0]);

  const getInput = (year: number, day: number, useExample: boolean, part: Part = 1): string => {
    if (!useExample) {
      const realInput = loadExports(inputs, year, day).input;
      return typeof realInput === 'string' ? realInput : '';
    }

    const { example, part2Example } = loadExports(examples, year, day);
    // Part 2 runs on its own example when the day has one; otherwise both parts share `example`
    const value =
      part === 2 && typeof part2Example === 'string' && part2Example ? part2Example : example;
    return typeof value === 'string' ? value : '';
  };

  return {
    getYears() {
      const years = [solutions, inputs, examples].flatMap((index) => [...index.keys()].map(yearOf));
      return [...new Set(years)].sort((a, b) => a - b);
    },

    getDays(year) {
      return [...solutions.keys()]
        .filter((key) => yearOf(key) === year)
        .map((key) => Number(key.split('/')[1]))
        .sort((a, b) => a - b);
    },

    getSolution(year, day) {
      const padded = String(day).padStart(2, '0');
      const exports = loadExports(solutions, year, day);
      const part1 = exports[`solveDay${padded}Part1`];
      const part2 = exports[`solveDay${padded}Part2`];
      if (typeof part1 !== 'function' || typeof part2 !== 'function') return undefined;
      return { part1: part1 as DaySolution['part1'], part2: part2 as DaySolution['part2'] };
    },

    getInput,

    hasInput(year, day, useExample, part) {
      return getInput(year, day, useExample, part).length > 0;
    },

    getExpected(year, day) {
      return (loadExports(examples, year, day).expected as ExpectedAnswers | undefined) ?? {};
    },
  };
}
