#!/bin/bash

# Downloads your personal puzzle input into years/<year>/dayXX/input.ts.
# Needs your adventofcode.com session cookie as AOC_SESSION in .env (see .env.example).
# Inputs are gitignored: AoC asks that they not be published. An input already on disk is never fetched again.
# Usage: ./scripts/fetch-input.sh <year> <day_number>
# Example: ./scripts/fetch-input.sh 2026 7

set -e

USAGE="Usage: ./scripts/fetch-input.sh <year> <day_number>
Example: ./scripts/fetch-input.sh 2026 7"

if ! [[ "$1" =~ ^[0-9]{4}$ ]] || ! [[ "$2" =~ ^[0-9]+$ ]] || [ $((10#$2)) -lt 1 ] || [ $((10#$2)) -gt 25 ]; then
  echo "$USAGE"
  exit 1
fi

YEAR=$1
DAY=$((10#$2))
PADDED_DAY=$(printf "%02d" $DAY)

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

DAY_DIR="$PROJECT_ROOT/years/${YEAR}/day${PADDED_DAY}"
INPUT_FILE="$DAY_DIR/input.ts"
ENV_FILE="$PROJECT_ROOT/.env"

# A scaffolded day has an empty input template, which counts as not fetched yet
if [ -f "$INPUT_FILE" ] && ! grep -qF 'export const input = ``' "$INPUT_FILE"; then
  echo "⏭️  Input already exists: $INPUT_FILE"
  exit 0
fi

AOC_SESSION=""
if [ -f "$ENV_FILE" ]; then
  AOC_SESSION=$(grep -E '^AOC_SESSION=' "$ENV_FILE" | head -1 | cut -d= -f2- | tr -d "\"' \r")
fi

if [ -z "$AOC_SESSION" ]; then
  echo "AOC_SESSION is not set. Copy .env.example to .env and add your adventofcode.com session cookie." >&2
  exit 1
fi

echo "📥 Fetching $YEAR Day $DAY input..."

BODY_FILE="$(mktemp)"
trap 'rm -f "$BODY_FILE"' EXIT

# The cookie goes to curl on stdin so it never appears in the process list
HTTP_CODE=$(printf 'cookie = "session=%s"\n' "$AOC_SESSION" | curl -sS --max-time 30 -K - \
  -A "advent-of-code-fetch-script" \
  -o "$BODY_FILE" -w '%{http_code}' \
  "https://adventofcode.com/${YEAR}/day/${DAY}/input")

case "$HTTP_CODE" in
  200) ;;
  400 | 500)
    echo "AoC rejected the session cookie. It may have expired; copy a fresh one into .env." >&2
    exit 1
    ;;
  404)
    echo "AoC has no input for $YEAR Day $DAY yet. Puzzles unlock at midnight Eastern." >&2
    exit 1
    ;;
  *)
    echo "AoC responded with HTTP $HTTP_CODE." >&2
    exit 1
    ;;
esac

# The input is embedded in a template literal, so these characters would corrupt the file
if grep -Eq '[`\\]|\$\{' "$BODY_FILE"; then
  echo "The input contains a backtick, backslash, or \${ and cannot be embedded safely." >&2
  exit 1
fi

mkdir -p "$DAY_DIR"
{
  printf 'export const input = `\n'
  cat "$BODY_FILE"
  printf '`.trim();\n'
} > "$INPUT_FILE"

echo "   ✅ $INPUT_FILE"
