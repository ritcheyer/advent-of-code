# Advent of Code

My solutions to [Advent of Code](https://adventofcode.com) puzzles from every year I've played (2023 through 2026), in a React Native (Expo) app that runs each day's solution against its example or my real input. This project isn't affiliated with Advent of Code.

## Getting Started

### Prerequisites

- Node.js (v22.18 or higher, for built-in TypeScript support in the tests)
- npm

### Installation

```bash
npm install
```

### Running the App

```bash
npx expo start
```

Press `w` to open the web version. Pick a year and a day, then flip between Example and Real Input. With Example selected, a day shows a check mark when its output matches the answers recorded for the example.

## Puzzle Inputs

Advent of Code asks that code repositories not include puzzle text or personal puzzle inputs ([FAQ](https://adventofcode.com/2025/about#faq_copying)), so neither is committed here. Every day's `input.ts`, `example.ts`, and `data/` folder is gitignored, which means a fresh clone has solutions and notes but no data.

To fetch your own inputs:

1. Copy `.env.example` to `.env` and set `AOC_SESSION` to the session cookie from your logged-in adventofcode.com browser session.
2. Run `./scripts/fetch-input.sh <year> <day>`.
3. Paste the example from the puzzle description into that day's `example.ts`, with the answers the puzzle gives for it. If Part 2 comes with a different example, export it as `part2Example` and Part 2 will run on it.

## Project Structure

```plaintext
advent-of-code/
├── years/
│   └── 2026/                 # One folder per year
│       └── day01/            # Everything for one day lives together
│           ├── solution.ts   # solveDay01Part1 / solveDay01Part2
│           ├── notes.md      # planning notes
│           ├── input.ts      # real input (gitignored)
│           └── example.ts    # example input + expected answers (gitignored)
├── src/
│   ├── registry.ts           # Finds solutions, inputs, and examples by year and day
│   ├── years.ts              # Feeds the registry from the files under years/
│   └── utils/parse.ts        # Shared parsing helpers
├── scripts/                  # new-day.sh, fetch-input.sh, and their tests
├── templates/                # Starting files for a new day
├── App.tsx                   # Main app component
└── [config files]            # app.json, package.json, tsconfig.json, ...
```

## Adding a Day

```bash
./scripts/new-day.sh 2026 7
./scripts/fetch-input.sh 2026 7
```

Then write the solution in `years/2026/day07/solution.ts`. There are no index files to edit: the app finds the day by its folder. If the day does not show up, restart the dev server.

## Tests and Checks

```bash
npm test              # registry unit tests and script integration tests
npm run typecheck     # TypeScript
npm run lint          # ESLint
npm run format:check  # Prettier (npm run format fixes it)
npm run check-examples  # every day of every year, run on its example
```

GitHub Actions runs the first four on every push and pull request. `check-examples` needs your local example files, which are gitignored, so run it yourself after changing shared code: it makes sure the earlier years still pass. Add a year, or a year and a day, to narrow it (`npm run check-examples -- 2025 9`). The Node version is pinned in `.nvmrc` (use `nvm use`).

## About the Older Years

The 2023 and 2024 solutions started as standalone Node scripts and were ported to the same `solveDayXXPartN` format as the later years. Where a day's Part 2 was never finished, it is the template stub. Days that were never completed remain as the original scripts.
