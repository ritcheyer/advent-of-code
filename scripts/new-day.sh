#!/bin/bash

# Script to scaffold a new Advent of Code day. The app discovers it automatically.
# Usage: ./scripts/new-day.sh <year> <day_number>
# Example: ./scripts/new-day.sh 2026 7

set -e

USAGE="Usage: ./scripts/new-day.sh <year> <day_number>
Example: ./scripts/new-day.sh 2026 7"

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
SOLUTION_FILE="$DAY_DIR/solution.ts"
INPUT_FILE="$DAY_DIR/input.ts"
EXAMPLE_FILE="$DAY_DIR/example.ts"
NOTES_FILE="$DAY_DIR/notes.md"

echo "🎄 Scaffolding $YEAR Day $DAY..."
echo ""

mkdir -p "$DAY_DIR"

# === Create files from templates (skip if exists) ===
echo "📝 Creating files..."

if [ -f "$SOLUTION_FILE" ]; then
  echo "   ⏭️  Solution file already exists: $SOLUTION_FILE"
else
  sed "s/XX/${PADDED_DAY}/g" "$PROJECT_ROOT/templates/solution.ts.template" > "$SOLUTION_FILE"
  echo "   ✅ $SOLUTION_FILE"
fi

if [ -f "$INPUT_FILE" ]; then
  echo "   ⏭️  Input file already exists: $INPUT_FILE"
else
  sed "s/XX/${PADDED_DAY}/g" "$PROJECT_ROOT/templates/input.ts.template" > "$INPUT_FILE"
  echo "   ✅ $INPUT_FILE"
fi

if [ -f "$EXAMPLE_FILE" ]; then
  echo "   ⏭️  Example file already exists: $EXAMPLE_FILE"
else
  sed "s/XX/${PADDED_DAY}/g" "$PROJECT_ROOT/templates/example.ts.template" > "$EXAMPLE_FILE"
  echo "   ✅ $EXAMPLE_FILE"
fi

if [ -f "$NOTES_FILE" ]; then
  echo "   ⏭️  Notes file already exists: $NOTES_FILE"
else
  sed "s/XX/${DAY}/g" "$PROJECT_ROOT/templates/notes.md.template" > "$NOTES_FILE"
  echo "   ✅ $NOTES_FILE"
fi

echo ""
echo "🎉 $YEAR Day $DAY is ready! Happy coding!"
