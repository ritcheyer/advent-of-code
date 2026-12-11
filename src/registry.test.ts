import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createRegistry } from './registry.ts';

const solution = (day: string) => ({
  [`solveDay${day}Part1`]: (input: string) => `p1:${input}`,
  [`solveDay${day}Part2`]: (input: string) => `p2:${input}`,
});

const modules = (entries: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(entries).map(([key, mod]) => [key, () => mod]));

const registry = createRegistry({
  solutions: modules({
    './2025/day01/solution.ts': solution('01'),
    './2025/day10/solution.ts': solution('10'),
    './2025/day02/solution.ts': solution('02'),
    './2026/day01/solution.ts': solution('01'),
    './2026/day03/solution.ts': { somethingElse: 1 },
  }),
  inputs: modules({
    './2025/day01/input.ts': { input: 'real-2025-1' },
    './2025/day02/input.ts': { input: '' },
    './2025/day05/input.ts': { input: 'real-2025-5' },
  }),
  examples: modules({
    './2025/day01/example.ts': { example: 'ex-2025-1', expected: { part1: 3, part2: 6 } },
    './2025/day02/example.ts': { example: 'ex-2025-2' },
    './2025/day05/example.ts': { example: 'ex-2025-5', part2Example: 'ex2-2025-5' },
    './2025/day06/example.ts': { example: 'ex-2025-6', part2Example: '' },
  }),
});

describe('getYears', () => {
  it('returns each year once, ascending, across all module kinds', () => {
    assert.deepEqual(registry.getYears(), [2025, 2026]);
  });

  it('includes a year that only has an input file', () => {
    const r = createRegistry({
      solutions: {},
      inputs: modules({ './2024/day05/input.ts': { input: 'x' } }),
      examples: {},
    });
    assert.deepEqual(r.getYears(), [2024]);
  });

  it('ignores keys that do not match the expected layout', () => {
    const r = createRegistry({
      solutions: modules({ './notes/day01/solution.ts': solution('01'), './2025/readme.ts': {} }),
      inputs: {},
      examples: {},
    });
    assert.deepEqual(r.getYears(), []);
  });
});

describe('getDays', () => {
  it('returns the days with a solution for the year, ascending', () => {
    assert.deepEqual(registry.getDays(2025), [1, 2, 10]);
    assert.deepEqual(registry.getDays(2026), [1, 3]);
  });

  it('returns an empty list for an unknown year', () => {
    assert.deepEqual(registry.getDays(1999), []);
  });
});

describe('getSolution', () => {
  it('returns both parts bound to the exports named for the day', () => {
    const found = registry.getSolution(2025, 10);
    assert.equal(found?.part1('a'), 'p1:a');
    assert.equal(found?.part2('a'), 'p2:a');
  });

  it('keeps years separate', () => {
    assert.ok(registry.getSolution(2026, 1));
    assert.equal(registry.getSolution(2026, 2), undefined);
  });

  it('returns undefined when the module lacks the expected exports', () => {
    assert.equal(registry.getSolution(2026, 3), undefined);
  });
});

describe('getInput', () => {
  it('returns the real input or the example input', () => {
    assert.equal(registry.getInput(2025, 1, false), 'real-2025-1');
    assert.equal(registry.getInput(2025, 1, true), 'ex-2025-1');
  });

  it('returns an empty string when the file is missing', () => {
    assert.equal(registry.getInput(2025, 10, false), '');
    assert.equal(registry.getInput(2026, 1, true), '');
  });

  it('uses the Part 2 example for Part 2 when the day has one', () => {
    assert.equal(registry.getInput(2025, 5, true, 2), 'ex2-2025-5');
  });

  it('uses the main example for Part 1, and when no part is given', () => {
    assert.equal(registry.getInput(2025, 5, true, 1), 'ex-2025-5');
    assert.equal(registry.getInput(2025, 5, true), 'ex-2025-5');
  });

  it('falls back to the main example for Part 2 when there is no Part 2 example', () => {
    assert.equal(registry.getInput(2025, 1, true, 2), 'ex-2025-1');
  });

  it('falls back to the main example when the Part 2 example is empty', () => {
    assert.equal(registry.getInput(2025, 6, true, 2), 'ex-2025-6');
  });

  it('ignores the part for the real input', () => {
    assert.equal(registry.getInput(2025, 5, false, 2), 'real-2025-5');
    assert.equal(registry.getInput(2025, 5, false, 1), 'real-2025-5');
  });
});

describe('hasInput', () => {
  it('is true only for non-empty content', () => {
    assert.equal(registry.hasInput(2025, 1, false), true);
    assert.equal(registry.hasInput(2025, 2, false), false);
    assert.equal(registry.hasInput(2025, 2, true), true);
    assert.equal(registry.hasInput(2026, 1, false), false);
  });

  it('checks the example that the given part would run on', () => {
    assert.equal(registry.hasInput(2025, 5, true, 2), true);
    assert.equal(registry.hasInput(2025, 1, true, 2), true);
    assert.equal(registry.hasInput(2026, 1, true, 2), false);
  });
});

describe('getExpected', () => {
  it('returns the expected example answers', () => {
    assert.deepEqual(registry.getExpected(2025, 1), { part1: 3, part2: 6 });
  });

  it('returns an empty object when none are recorded or the file is missing', () => {
    assert.deepEqual(registry.getExpected(2025, 2), {});
    assert.deepEqual(registry.getExpected(2026, 1), {});
  });
});
