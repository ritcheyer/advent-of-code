#!/bin/bash

# Wraps text from stdin in a TypeScript template literal, escaping backslashes, backticks, and ${ so any input survives.
# Usage: ./scripts/wrap-input.sh < raw-input.txt > years/2026/day01/input.ts

set -e

printf 'export const input = `\n'
sed -e 's/\\/\\\\/g' -e 's/`/\\`/g' -e 's/\${/\\${/g'
printf '`.trim();\n'
