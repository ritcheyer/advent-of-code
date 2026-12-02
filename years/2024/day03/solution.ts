const mulRegex = /(mul\(\d*,\d*\))/g;

/**
 * Add up the products of every mul(a,b) instruction in the text.
 * @param text - Corrupted memory containing mul(a,b) instructions.
 * @returns The sum of all a * b products.
 */
function sumMuls(text: string): number {
  const found = text.match(mulRegex) ?? [];

  let sum = 0;

  for (const element of found) {
    const [a, b] = element.match(/\d+/g) ?? [];
    sum = sum + Number(a) * Number(b);
  }

  return sum;
}

export function solveDay03Part1(input: string): number {
  return sumMuls(input);
}

export function solveDay03Part2(input: string): number {
  // the real data is several lines; join them so a don't() carries across line breaks
  const newData = input.split('\n').join('');

  const separator = /(do\(\))/i;
  const dontRegex = /(don't\(\))/g;

  const result = newData.split(separator);
  const filterDo = result.filter((word) => word !== 'do()');

  // keep only what comes before the first don't() in each do() section
  const enabledSections = filterDo.map((element) => element.split(dontRegex)[0]);

  return sumMuls(enabledSections.join(', '));
}
