import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, describe, it } from 'node:test';
import { checkExamples, formatResult, hasFailures } from './checkExamples.ts';

const roots: string[] = [];

/** Makes an empty `years/` folder in the temp directory and returns its path. */
function makeRoot(): string {
  const root = mkdtempSync(join(tmpdir(), 'aoc-check-'));
  roots.push(root);
  return root;
}

/** Writes a day folder with the given solution and example source (either may be left out). */
function makeDay(
  root: string,
  year: number,
  day: string,
  files: { solution?: string; example?: string },
): void {
  const dir = join(root, String(year), `day${day}`);
  mkdirSync(dir, { recursive: true });
  if (files.solution !== undefined) writeFileSync(join(dir, 'solution.ts'), files.solution);
  if (files.example !== undefined) writeFileSync(join(dir, 'example.ts'), files.example);
}

const solution = (day: string, part1: string, part2: string) =>
  `export function solveDay${day}Part1(input: string) { return ${part1}; }\n` +
  `export function solveDay${day}Part2(input: string) { return ${part2}; }\n`;

after(() => roots.forEach((root) => rmSync(root, { recursive: true, force: true })));

describe('checkExamples', () => {
  it('marks a part ok when its answer matches the expected one', async () => {
    const root = makeRoot();
    makeDay(root, 2090, '01', {
      solution: solution('01', 'input.length', 'input.toUpperCase()'),
      example:
        "export const example = 'abc';\nexport const expected = { part1: 3, part2: 'ABC' };\n",
    });
    const [result] = await checkExamples(root);
    assert.equal(result.part1?.status, 'ok');
    assert.equal(result.part2?.status, 'ok');
  });

  it('marks a part wrong and keeps what it got and what was expected', async () => {
    const root = makeRoot();
    makeDay(root, 2090, '01', {
      solution: solution('01', 'input.length', '0'),
      example: "export const example = 'abc';\nexport const expected = { part1: 99 };\n",
    });
    const [result] = await checkExamples(root);
    assert.deepEqual(result.part1, { status: 'wrong', got: '3', expected: '99' });
  });

  it('leaves a part unchecked when no answer is expected for it', async () => {
    const root = makeRoot();
    makeDay(root, 2090, '01', {
      solution: solution('01', 'input.length', 'input.length'),
      example: "export const example = 'abc';\nexport const expected = { part1: 3 };\n",
    });
    const [result] = await checkExamples(root);
    assert.equal(result.part1?.status, 'ok');
    assert.deepEqual(result.part2, { status: 'unchecked', got: '3' });
  });

  it('runs Part 2 on part2Example when the day has one', async () => {
    const root = makeRoot();
    makeDay(root, 2090, '01', {
      solution: solution('01', 'input', 'input'),
      example:
        "export const example = 'one';\nexport const part2Example = 'two';\n" +
        "export const expected = { part1: 'one', part2: 'two' };\n",
    });
    const [result] = await checkExamples(root);
    assert.equal(result.part1?.status, 'ok');
    assert.equal(result.part2?.status, 'ok');
  });

  it('skips a day that has no example.ts', async () => {
    const root = makeRoot();
    makeDay(root, 2090, '01', { solution: solution('01', '1', '2') });
    const [result] = await checkExamples(root);
    assert.equal(result.skipped, 'no example');
    assert.equal(result.part1, undefined);
  });

  it('skips a day that has no solution.ts', async () => {
    const root = makeRoot();
    makeDay(root, 2090, '01', { example: "export const example = 'x';\n" });
    const [result] = await checkExamples(root);
    assert.equal(result.skipped, 'no solution');
  });

  it('reports a crash with its message and still checks the other days', async () => {
    const root = makeRoot();
    makeDay(root, 2090, '01', {
      solution: solution('01', "(() => { throw new Error('boom'); })()", '2'),
      example: "export const example = 'x';\nexport const expected = { part1: 1, part2: 2 };\n",
    });
    makeDay(root, 2090, '02', {
      solution: solution('02', '1', '2'),
      example: "export const example = 'x';\nexport const expected = { part1: 1, part2: 2 };\n",
    });
    const results = await checkExamples(root);
    assert.deepEqual(results[0].part1, { status: 'crash', error: 'boom' });
    assert.equal(results[0].part2?.status, 'ok');
    assert.equal(results[1].part1?.status, 'ok');
  });

  it('silences console.log from a solution and puts console.log back', async () => {
    const root = makeRoot();
    makeDay(root, 2090, '01', {
      solution:
        "export function solveDay01Part1(input: string) { console.log('noise'); return 1; }\n" +
        'export function solveDay01Part2(input: string) { return 2; }\n',
      example: "export const example = 'x';\nexport const expected = { part1: 1, part2: 2 };\n",
    });
    let calls = 0;
    const spy = () => {
      calls++;
    };
    const original = console.log;
    console.log = spy;
    try {
      await checkExamples(root);
      assert.equal(calls, 0);
      assert.equal(console.log, spy);
    } finally {
      console.log = original;
    }
  });

  it('only looks at the year and day it is asked about', async () => {
    const root = makeRoot();
    for (const [year, day] of [
      [2090, '01'],
      [2090, '02'],
      [2091, '01'],
    ] as const) {
      makeDay(root, year, day, {
        solution: solution(day, '1', '2'),
        example: "export const example = 'x';\nexport const expected = { part1: 1, part2: 2 };\n",
      });
    }
    assert.equal((await checkExamples(root)).length, 3);
    assert.deepEqual(
      (await checkExamples(root, { year: 2090 })).map((r) => `${r.year}/${r.day}`),
      ['2090/day01', '2090/day02'],
    );
    assert.deepEqual(
      (await checkExamples(root, { year: 2090, day: 2 })).map((r) => `${r.year}/${r.day}`),
      ['2090/day02'],
    );
  });

  it('lists results by year, then by day', async () => {
    const root = makeRoot();
    for (const [year, day] of [
      [2091, '01'],
      [2090, '10'],
      [2090, '02'],
    ] as const) {
      makeDay(root, year, day, { solution: solution(day, '1', '2') });
    }
    assert.deepEqual(
      (await checkExamples(root)).map((r) => `${r.year}/${r.day}`),
      ['2090/day02', '2090/day10', '2091/day01'],
    );
  });
});

describe('hasFailures', () => {
  it('is true for a wrong answer or a crash, and false for ok, unchecked, and skipped days', () => {
    const day = { year: '2090', day: 'day01' };
    assert.equal(
      hasFailures([{ ...day, part1: { status: 'wrong', got: '1', expected: '2' } }]),
      true,
    );
    assert.equal(hasFailures([{ ...day, part2: { status: 'crash', error: 'boom' } }]), true);
    assert.equal(hasFailures([{ ...day, part1: { status: 'ok', got: '1' } }]), false);
    assert.equal(hasFailures([{ ...day, part1: { status: 'unchecked', got: '1' } }]), false);
    assert.equal(hasFailures([{ ...day, skipped: 'no example' }]), false);
  });
});

describe('formatResult', () => {
  const day = { year: '2090', day: 'day01' };

  it('shows both parts on one line', () => {
    const line = formatResult({
      ...day,
      part1: { status: 'ok', got: '11' },
      part2: { status: 'unchecked', got: '4' },
    });
    assert.equal(line, '2090 day01  P1 11 OK | P2 4 (no expected)');
  });

  it('shows a wrong answer with the expected one, and a crash with its message', () => {
    const line = formatResult({
      ...day,
      part1: { status: 'wrong', got: '0', expected: '7' },
      part2: { status: 'crash', error: 'boom' },
    });
    assert.equal(line, '2090 day01  P1 0 WRONG (expected 7) | P2 CRASH (boom)');
  });

  it('says why a day was skipped', () => {
    assert.equal(
      formatResult({ ...day, skipped: 'no example' }),
      '2090 day01  skipped (no example.ts locally)',
    );
    assert.equal(
      formatResult({ ...day, skipped: 'no solution' }),
      '2090 day01  skipped (no solution.ts)',
    );
  });
});

describe('npm run check-examples (the command line)', () => {
  const repo = new URL('..', import.meta.url).pathname;
  const run = (...args: string[]) =>
    spawnSync('npm', ['run', '--silent', 'check-examples', '--', ...args], {
      cwd: repo,
      encoding: 'utf8',
    });

  it('exits 0 and prints each day when every checked answer matches', () => {
    const root = makeRoot();
    makeDay(root, 2090, '01', {
      solution: solution('01', '1', '2'),
      example: "export const example = 'x';\nexport const expected = { part1: 1, part2: 2 };\n",
    });
    const { status, stdout } = run('--root', root);
    assert.equal(status, 0, stdout);
    assert.match(stdout, /2090 day01 {2}P1 1 OK \| P2 2 OK/);
    assert.match(stdout, /1 day listed; 0 failing/);
  });

  it('exits 1 and names the failing day when an answer is wrong', () => {
    const root = makeRoot();
    makeDay(root, 2090, '01', {
      solution: solution('01', '1', '2'),
      example: "export const example = 'x';\nexport const expected = { part1: 9, part2: 2 };\n",
    });
    const { status, stdout } = run('--root', root);
    assert.equal(status, 1);
    assert.match(stdout, /WRONG \(expected 9\)/);
    assert.match(stdout, /-> 2090 day01/);
  });

  it('resolves the @/ import alias that real solutions use', () => {
    const root = makeRoot();
    makeDay(root, 2090, '01', {
      solution:
        "import { parseLines } from '@/utils/parse';\n" +
        'export function solveDay01Part1(input: string) { return parseLines(input).length; }\n' +
        'export function solveDay01Part2(input: string) { return 0; }\n',
      example: "export const example = 'a\\nb\\nc';\nexport const expected = { part1: 3 };\n",
    });
    const { status, stdout } = run('--root', root);
    assert.equal(status, 0, stdout);
    assert.match(stdout, /P1 3 OK/);
  });

  it('takes a year and a day to narrow what it runs', () => {
    const root = makeRoot();
    for (const [year, day] of [
      [2090, '01'],
      [2091, '01'],
    ] as const) {
      makeDay(root, year, day, {
        solution: solution(day, '1', '2'),
        example: "export const example = 'x';\nexport const expected = { part1: 1, part2: 2 };\n",
      });
    }
    const { status, stdout } = run('--root', root, '2091');
    assert.equal(status, 0, stdout);
    assert.match(stdout, /2091 day01/);
    assert.doesNotMatch(stdout, /2090 day01/);
  });
});
