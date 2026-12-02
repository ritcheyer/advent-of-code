#!/bin/bash

# Integration tests for new-day.sh and fetch-input.sh.
# Each test runs the real scripts against a temporary copy of the project, so nothing in the repo is touched.
# fetch-input.sh's download itself needs a real AoC session cookie, so only its argument, skip, and credential checks run here.
# Usage: bash scripts/test-scripts.sh

set -u

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
failures=0
checks=0

pass_or_fail() {
  local description="$1" condition="$2"
  checks=$((checks + 1))
  if [ "$condition" != "0" ]; then
    echo "FAIL: $description"
    failures=$((failures + 1))
  fi
}

expect_file() {
  [ -f "$2" ]
  pass_or_fail "$1" $?
}

expect_contains() {
  grep -q -- "$2" "$3" 2>/dev/null
  pass_or_fail "$1" $?
}

expect_status() {
  [ "$2" = "$3" ]
  pass_or_fail "$1 (expected exit $3, got $2)" $?
}

expect_output_has() {
  printf '%s' "$3" | grep -q -- "$2"
  pass_or_fail "$1 (output: $3)" $?
}

new_project() {
  local dir
  dir="$(mktemp -d)"
  cp -R "$ROOT/scripts" "$ROOT/templates" "$dir/"
  echo "$dir"
}

# --- new-day.sh ---

project="$(new_project)"
output="$(cd "$project" && ./scripts/new-day.sh 2026 3 2>&1)"
status=$?
day_dir="$project/years/2026/day03"

expect_status "new-day succeeds" "$status" 0
expect_file "creates solution.ts" "$day_dir/solution.ts"
expect_file "creates notes.md" "$day_dir/notes.md"
expect_file "creates input.ts" "$day_dir/input.ts"
expect_file "creates example.ts" "$day_dir/example.ts"
expect_contains "solution has part 1 for the padded day" "solveDay03Part1" "$day_dir/solution.ts"
expect_contains "solution has part 2 for the padded day" "solveDay03Part2" "$day_dir/solution.ts"
expect_contains "notes title uses the plain day number" "^# Day 3$" "$day_dir/notes.md"
expect_contains "input.ts exports input" "export const input" "$day_dir/input.ts"
expect_contains "example.ts exports example" "export const example" "$day_dir/example.ts"
expect_contains "example.ts exports expected answers" "export const expected" "$day_dir/example.ts"
# A new day must not fail the format check that CI runs
"$ROOT/node_modules/.bin/prettier" --config "$ROOT/.prettierrc" --check "$day_dir/solution.ts" > /dev/null 2>&1
pass_or_fail "generated solution.ts passes Prettier" $?
[ ! -e "$project/src" ]
pass_or_fail "does not register the day in any index file" $?

# Re-running must never overwrite work in progress
echo "// my work" >> "$day_dir/solution.ts"
output="$(cd "$project" && ./scripts/new-day.sh 2026 3 2>&1)"
expect_contains "re-run keeps existing solution" "// my work" "$day_dir/solution.ts"
expect_output_has "re-run reports the skipped file" "already exists" "$output"

output="$(cd "$project" && ./scripts/new-day.sh 2026 12 2>&1)"
expect_file "pads two-digit days" "$project/years/2026/day12/solution.ts"
rm -rf "$project"

project="$(new_project)"
for args in "" "2026" "abc 3" "2026 abc" "26 3" "2026 0" "2026 26"; do
  # shellcheck disable=SC2086
  output="$(cd "$project" && ./scripts/new-day.sh $args 2>&1)"
  expect_status "new-day rejects '$args'" "$?" 1
  expect_output_has "new-day explains usage for '$args'" "Usage" "$output"
done
[ ! -e "$project/years" ]
pass_or_fail "invalid arguments create nothing" $?
rm -rf "$project"

# --- fetch-input.sh ---

project="$(new_project)"
for args in "" "2026" "abc 3" "2026 26"; do
  # shellcheck disable=SC2086
  output="$(cd "$project" && ./scripts/fetch-input.sh $args 2>&1)"
  expect_status "fetch-input rejects '$args'" "$?" 1
  expect_output_has "fetch-input explains usage for '$args'" "Usage" "$output"
done

output="$(cd "$project" && ./scripts/fetch-input.sh 2026 3 2>&1)"
expect_status "fetch-input without .env fails" "$?" 1
expect_output_has "fetch-input names the missing AOC_SESSION" "AOC_SESSION" "$output"
[ ! -e "$project/years/2026/day03/input.ts" ]
pass_or_fail "failed fetch writes no input file" $?

echo "AOC_SESSION=" > "$project/.env"
output="$(cd "$project" && ./scripts/fetch-input.sh 2026 3 2>&1)"
expect_status "fetch-input with an empty AOC_SESSION fails" "$?" 1
expect_output_has "fetch-input reports the empty AOC_SESSION" "AOC_SESSION" "$output"

# An input that is already present is never fetched again, even without credentials
rm -f "$project/.env"
mkdir -p "$project/years/2026/day03"
printf 'export const input = String.raw`abc`.trim();\n' > "$project/years/2026/day03/input.ts"
output="$(cd "$project" && ./scripts/fetch-input.sh 2026 3 2>&1)"
expect_status "fetch-input skips an existing input" "$?" 0
expect_output_has "fetch-input reports the skip" "already" "$output"
expect_contains "existing input is untouched" "abc" "$project/years/2026/day03/input.ts"
rm -rf "$project"

# --- wrap-input.sh ---

# Inputs such as corrupted-memory puzzles contain characters that are special inside a template literal
project="$(new_project)"
tricky=$'mul(2,4)%&${x}`tick`\\back\\slash$notbrace\nsecond line'
printf '%s\n' "$tricky" | "$project/scripts/wrap-input.sh" > "$project/wrapped.ts" 2>/dev/null
roundtrip="$(cd "$project" && node -e 'import("./wrapped.ts").then(m => process.stdout.write(m.input))' 2>/dev/null)"
[ "$roundtrip" = "$tricky" ]
pass_or_fail "wrap-input round-trips backticks, \${, and backslashes" $?

printf 'plain\ntext\n' | "$project/scripts/wrap-input.sh" > "$project/plain.ts" 2>/dev/null
roundtrip="$(cd "$project" && node -e 'import("./plain.ts").then(m => process.stdout.write(m.input))' 2>/dev/null)"
[ "$roundtrip" = $'plain\ntext' ]
pass_or_fail "wrap-input trims the trailing newline from plain input" $?
rm -rf "$project"

if [ "$failures" -eq 0 ]; then
  echo "scripts: $checks checks passed"
else
  echo "scripts: $failures of $checks checks failed"
  exit 1
fi
