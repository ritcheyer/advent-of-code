import { fileURLToPath } from 'node:url';
import { checkExamples, formatResult, hasFailures } from '../src/checkExamples.ts';

// Usage: npm run check-examples [-- <year> [<day>]] [--root <years folder>]
const args = process.argv.slice(2);
let root = fileURLToPath(new URL('../years/', import.meta.url));
const numbers: number[] = [];

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--root') root = args[++i];
  else numbers.push(Number(args[i]));
}

const [year, day] = numbers;
const results = await checkExamples(root, { year, day });
results.forEach((result) => console.log(formatResult(result)));

const failing = results.filter((result) => hasFailures([result]));
console.log(
  `\n${results.length} day${results.length === 1 ? '' : 's'} listed; ${failing.length} failing`,
);
for (const result of failing) {
  console.log(
    `  -> ${result.year} ${result.day}: ${formatResult(result).split('  ').slice(1).join('  ')}`,
  );
}

process.exit(failing.length > 0 ? 1 : 0);
