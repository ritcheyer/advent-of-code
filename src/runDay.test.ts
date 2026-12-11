import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createRegistry } from './registry.ts';
import { runDay } from './runDay.ts';

const modules = (entries: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(entries).map(([key, mod]) => [key, () => mod]));

const registry = createRegistry({
  solutions: modules({
    './2025/day01/solution.ts': {
      solveDay01Part1: (input: string) => `p1:${input}`,
      solveDay01Part2: (input: string) => input.length,
    },
    './2025/day02/solution.ts': {
      solveDay02Part1: () => {
        throw new Error('boom');
      },
      solveDay02Part2: () => 0,
    },
    './2025/day03/solution.ts': {
      solveDay03Part1: () => 1,
      solveDay03Part2: () => 2,
    },
    './2025/day04/solution.ts': {
      solveDay04Part1: () => 3,
      solveDay04Part2: () => 4,
    },
    './2025/day05/solution.ts': {
      solveDay05Part1: (input: string) => `p1:${input}`,
      solveDay05Part2: (input: string) => `p2:${input}`,
    },
  }),
  inputs: modules({
    './2025/day01/input.ts': { input: 'real' },
    './2025/day02/input.ts': { input: 'real' },
    './2025/day04/input.ts': { input: 'real' },
    './2025/day05/input.ts': { input: 'real' },
  }),
  examples: modules({
    './2025/day01/example.ts': { example: 'ex', expected: { part1: 'p1:ex', part2: 99 } },
    './2025/day02/example.ts': { example: 'ex' },
    './2025/day03/example.ts': { example: 'ex', expected: { part1: 1 } },
    './2025/day04/example.ts': { example: 'ex' },
    './2025/day05/example.ts': {
      example: 'ex',
      part2Example: 'ex2',
      expected: { part1: 'p1:ex', part2: 'p2:ex2' },
    },
  }),
});

describe('runDay', () => {
  it('returns undefined when the day has no solution', () => {
    assert.equal(runDay(registry, 2025, 9, true), undefined);
  });

  it('runs both parts on the example input', () => {
    const results = runDay(registry, 2025, 1, true);
    assert.equal(results?.part1, 'p1:ex');
    assert.equal(results?.part2, '2');
  });

  it('runs both parts on the real input', () => {
    const results = runDay(registry, 2025, 1, false);
    assert.equal(results?.part1, 'p1:real');
    assert.equal(results?.part2, '4');
  });

  it('checks the example answers, part by part', () => {
    const results = runDay(registry, 2025, 1, true);
    assert.equal(results?.part1Correct, true);
    assert.equal(results?.part2Correct, false);
  });

  it('only checks the parts that have an expected answer', () => {
    const results = runDay(registry, 2025, 3, true);
    assert.equal(results?.part1Correct, true);
    assert.equal(results?.part2Correct, undefined);
  });

  it('does not check answers for the real input', () => {
    const results = runDay(registry, 2025, 1, false);
    assert.equal(results?.part1Correct, undefined);
    assert.equal(results?.part2Correct, undefined);
  });

  it('flags an example that has no expected answers', () => {
    assert.equal(runDay(registry, 2025, 4, true)?.noExpected, true);
  });

  it('does not flag an example that has at least one expected answer', () => {
    assert.equal(runDay(registry, 2025, 1, true)?.noExpected, false);
    assert.equal(runDay(registry, 2025, 3, true)?.noExpected, false);
  });

  it('does not flag the real input, which never has expected answers', () => {
    assert.equal(runDay(registry, 2025, 4, false)?.noExpected, false);
  });

  it('runs each part on its own example when the day has a Part 2 example', () => {
    const results = runDay(registry, 2025, 5, true);
    assert.equal(results?.part1, 'p1:ex');
    assert.equal(results?.part2, 'p2:ex2');
  });

  it('checks each part against the expected answer for its own example', () => {
    const results = runDay(registry, 2025, 5, true);
    assert.equal(results?.part1Correct, true);
    assert.equal(results?.part2Correct, true);
  });

  it('runs both parts on the real input even when the day has a Part 2 example', () => {
    const results = runDay(registry, 2025, 5, false);
    assert.equal(results?.part1, 'p1:real');
    assert.equal(results?.part2, 'p2:real');
  });

  it('flags a missing input instead of running the solution', () => {
    const results = runDay(registry, 2025, 3, false);
    assert.equal(results?.missingInput, true);
    assert.equal(results?.part1, '-');
  });

  it('reports Error for both parts when a solution throws', () => {
    const results = runDay(registry, 2025, 2, false);
    assert.equal(results?.part1, 'Error');
    assert.equal(results?.part2, 'Error');
  });

  it('gives different results for the same day in each mode', () => {
    assert.notDeepEqual(runDay(registry, 2025, 1, true), runDay(registry, 2025, 1, false));
  });
});
