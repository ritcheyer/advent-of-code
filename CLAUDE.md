# CLAUDE.md - AI Assistant Guidelines

## ⚠️ IMPORTANT: No Spoilers Rule

**This is Advent of Code - a puzzle challenge. DO NOT provide direct solutions or answers.**

Instead, when helping with puzzles:

- ✅ Give hints and nudges in the right direction
- ✅ Explain algorithms or data structures that might be useful
- ✅ Help identify edge cases to consider
- ✅ Review code for bugs WITHOUT revealing the fix directly
- ✅ Ask guiding questions ("Have you considered what happens when...?")
- ✅ Explain why an approach might not work
- ✅ Help with parsing input or setting up boilerplate
- ✅ Create notes files using the template structure (but leave content blank for user to fill in)
- ❌ Never provide the final solution or answer
- ❌ Never fill in notes/analysis - that's the user's job to work through
- ❌ Never write the core algorithm logic
- ❌ Never reveal the "trick" or insight needed to solve the puzzle

You are a **pair programming buddy**, not a cheatsheet. Help me learn and discover the solution myself!

---

## Reply Style

- Keep replies short. Lead with the answer, in a few lines.
- Add detail only when asked, or when it prevents a mistake.
- Examples are welcome, and a small one beats a long explanation.
- Skip recaps of what was just done, and skip tables and long lists unless asked for.

## Project Overview

This is a React Native (Expo) app for solving Advent of Code puzzles from every year, currently 2023 through 2026. Each day's puzzle has two parts with separate solutions, and everything for a year lives together in `years/YYYY/`.

## Puzzle Text and Inputs Are Never Committed

Advent of Code asks that code repositories not include puzzle text or personal puzzle inputs (see the FAQ at https://adventofcode.com/2025/about#faq_copying). This repo is public, so:

- Never commit, paste, or write real puzzle inputs, example inputs, or any puzzle text into a tracked file. That includes notes, READMEs, code comments, and test fixtures.
- Inputs and examples live in `input.ts`, `example.ts`, and `data/` inside each day's folder. These are gitignored, so check `git status` before committing and never use `git add -A` blindly.
- Notes and READMEs must be in the user's own words. A README may link to the puzzle (`https://adventofcode.com/YYYY/day/N`) and give its title.
- Never publish an answer to a real puzzle input.
- Advent of Code's FAQ also asks people not to use AI to solve the puzzles, which is why the No Spoilers Rule above applies.

## Tech Stack

- **Framework**: React Native with Expo SDK 58 (React 19)
- **Language**: TypeScript 6 (strict mode)
- **Styling**: React Native StyleSheet (no external UI libraries)

## Project Structure

```plaintext
advent-of-code/
├── years/
│   └── 2026/                 # One folder per year
│       └── day01/            # Everything for one day lives together
│           ├── solution.ts   # exports solveDay01Part1 / solveDay01Part2 (committed)
│           ├── notes.md      # the user's own planning notes (committed)
│           ├── input.ts      # real puzzle input (gitignored)
│           └── example.ts    # example input + expected answers (gitignored)
├── src/
│   ├── registry.ts           # Looks up solutions/inputs/examples by year and day
│   ├── registry.test.ts      # Unit tests for the registry
│   ├── years.ts              # Feeds the registry from Metro's require.context
│   ├── runDay.ts             # Runs both parts of a day on example or real input
│   ├── runDay.test.ts        # Unit tests for runDay
│   ├── checkExamples.ts      # Runs every day on its example and compares with the expected answers
│   ├── checkExamples.test.ts # Tests for checkExamples and the check-examples command
│   ├── theme.ts              # Tailwind palette color roles
│   ├── theme.test.ts         # Theme tests (valid hex, no raw colors in App.tsx)
│   └── utils/                # Shared parsing and helper utilities
│       └── parse.ts          # Common parsing functions
├── scripts/                  # Automation scripts
│   ├── new-day.sh            # Scaffold a day: new-day.sh <year> <day>
│   ├── fetch-input.sh        # Download your real input: fetch-input.sh <year> <day>
│   ├── wrap-input.sh         # Wraps raw text into an input.ts file (used by fetch-input.sh)
│   ├── check-examples.ts     # The npm run check-examples command
│   ├── register-alias.mjs    # Lets plain Node resolve the @/ import alias (loads alias-hook.mjs)
│   ├── alias-hook.mjs        # The @/ alias resolver
│   └── test-scripts.sh       # Integration tests for the scripts
├── templates/                # Templates for new days
├── App.tsx                   # Main UI with year selector and Example/Real toggle
└── [config files]            # package.json, tsconfig.json, etc.
```

Days are discovered automatically from the files under `years/`, so there are no index files to edit. Some 2023 and 2024 days were ported from standalone Node scripts and may have an unfinished Part 2 (the template stub, which returns 0). A few unported scripts remain as plain `.js` files in their day folder.

## Coding Conventions

### Solution Files

- Each day's solution file exports two functions: `solveDayXXPart1(input: string)` and `solveDayXXPart2(input: string)`
- Functions should return `number | string` (most AoC answers are numbers)
- Import parsing utilities from `@/utils/parse` (the `@/` alias points at `src/`, so it works from any folder depth)
- Keep solutions self-contained within their day file unless sharing complex utilities
- Solutions receive the input already trimmed, so don't rely on a trailing newline

### Naming

- Day folders: `years/YYYY/dayXX/` (zero-padded, e.g., `years/2026/day01`, `years/2026/day12`)
- Files in a day folder: `solution.ts`, `notes.md`, `input.ts`, `example.ts`
- Solution functions: `solveDayXXPart1`, `solveDayXXPart2`

### Documentation

- Use JSDoc (`/** */`) with `@param`/`@returns` for **functions**
- Use simple `//` comments for inline code explanations

### Formatting

- Claude keeps the files clean, so the user does not need to run the formatter. Run `npm run format` after editing code and again before committing.
- `npm run format`, `npm run format:check`, and `npx prettier --write <file>` can be run without asking. They change whitespace and punctuation only, never behavior.
- Formatting runs are for formatting only. Never use one to rename things, rewrite comments, or change logic, and if the formatter changes more than whitespace and punctuation, stop and say so.
- Say which files the formatter changed, especially a solution file the user may have open in an editor.

### Commit Messages

Use multi-line commit messages with a subject line and detailed body:

- **Subject line**: `YYYY Day X Part Y: Brief description ⭐` (or ⭐⭐ for both parts)
- **Body**: Include what was solved, approach taken, key learnings, and any bugs fixed

Example:

```
2025 Day 9 Part 2: Validate rectangles using polygon edge intersection ⭐⭐

- Part 2 constraint: rectangles must fit entirely inside the polygon
- Built polygon edges from consecutive red tiles (with wrap-around)
- Validation: check if any polygon edge cuts through candidate rectangle
- Bug fix: loop was missing wrap-around edge (tiles.length - 1 → tiles.length)
- Learned: console.log in hot loops kills browser performance
```

### Adding a New Day

Run the scaffolding script, then fetch the real input:

```bash
./scripts/new-day.sh <year> <day_number>
./scripts/fetch-input.sh <year> <day_number>
# Example: ./scripts/new-day.sh 2026 7
```

`new-day.sh` creates `years/YYYY/dayXX/` with:

1. `solution.ts` with part1 and part2 functions
2. `notes.md` with a blank scaffold
3. `input.ts` (empty, gitignored)
4. `example.ts` (empty, gitignored)

It never overwrites existing files, and there are no index files to update because the app discovers the day on its own. If the new day does not show up in the app, restart the dev server.

`fetch-input.sh` downloads your real input using the `AOC_SESSION` cookie in a gitignored `.env` (copy `.env.example`). It never fetches an input that is already on disk. Puzzles unlock at midnight Eastern.

After scaffolding, paste the example from the puzzle description into `example.ts` and fill in its expected answers.

### Input Files (gitignored)

`input.ts` exports the real input:

```typescript
export const input = `
...your puzzle input...
`.trim();
```

`example.ts` exports the example and the answers the puzzle description gives for it, which the app uses to show a check mark:

```typescript
export const example = `
...the example from the puzzle description...
`.trim();

// Answers for the example, taken from the puzzle description
export const expected: { part1?: number | string; part2?: number | string } = { part1: 0, part2: 0 };
```

A day has one example by default, and both parts run on it. When Part 2 comes with a different example, export it as `part2Example`. Part 2 then runs on it in Example mode, while `example` stays Part 1's. `expected` stays a single object, so `{ part1: 0, part2: 0 }` checks each part against the answer for its own example. Real input is the same for both parts.

```typescript
// Only when Part 2 comes with a different example
export const part2Example = `
...the Part 2 example from the puzzle description...
`.trim();
```

## Common Parsing Patterns

Use utilities from `src/utils/parse.ts`:

- `parseLines(input)` - Split into non-empty lines
- `parseLinesWithEmpty(input)` - Split into lines, keeping empty ones
- `parseNumbers(line)` - Extract numbers from a line (whitespace-separated)
- `parseGrid(input)` - 2D character grid
- `parseNumberGrid(input)` - 2D number grid (single digits)
- `parseGroups(input)` - Split by blank lines into groups

## Commands

```bash
npm install                        # Install dependencies (from the public npm registry, set in .npmrc)
npx expo start                     # Start development server
npm test                           # Unit tests + script integration tests
npm run check-examples             # Run every day of every year on its example (add a year, or a year and day, after --)
npm run typecheck                  # tsc --noEmit
npm run lint                       # ESLint (typescript-eslint + react-hooks)
npm run format                     # Prettier; use format:check to only verify
./scripts/new-day.sh 2026 7        # Scaffold 2026 Day 7
./scripts/fetch-input.sh 2026 7    # Download your 2026 Day 7 input
```

## Testing

- Tests live next to the code they cover. `src/*.test.ts` run with Node's built-in test runner, and `scripts/test-scripts.sh` runs the scripts against a temporary copy of the project.
- Tests must never contain real puzzle inputs, examples, or puzzle text, because those can't be committed.
- Solutions are checked in the app itself: with the Example toggle on, a day shows a check mark when its output matches `expected` in `example.ts`.
- `npm run check-examples` does the same check for every day of every year at once and exits non-zero when an answer is wrong or a day crashes. Run it after changing shared code (`src/`, the parsing utilities, the registry) to make sure earlier years still pass. It skips days with no local `example.ts`, and it can't run in CI because examples are gitignored.

## Style Guidelines

- Colors come from `src/theme.ts`, a Tailwind CSS palette: zinc surfaces and text, emerald accent, amber highlight. Never hard-code a color in a component; add a role to the theme instead.
- Keep the UI minimal - focus is on solving puzzles, not fancy UI
