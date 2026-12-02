/**
 * Problem:
 * =========
 * Given an input, find all the numbers that have a non-period symbol adjacent to it.
 * Adjacent means:
 *  - Directly above the number
 *  - Directly below the number
 *  - Directly left of the number
 *  - Directly right of the number
 *  - Diagonally top left or top right
 *  - Diagonally bottom left or bottom right
 *
 * Solution:
 * =========
 * 1. Injest the input and store as an array of objects (lines).
 * 2. Find the numbers within the array and determine:
 *    - their starting position
 *    - their row index
 * 3. Leverage the number-found to identify every character surrounding it:
 *    - Determine if the row is undefined or not - if undefined, make it simple and just return a period (.).
 *    - Determine the substring that matters for each row - every character surrounding a number.
 *    - Combine the top, current, and bottom rows; remove all numbers from the string as they don't matter
 *    - Determine is there is a symbol within the substring
 *    - If symbol exists, add it to the part numbers.
 *
 */

const REGEX_NUMBERS = /[0-9]+/g;
const REGEX_SYMBOLS = /[^0-9.]/;

interface PossiblePartNumber {
  value: string;
  startIndex: number;
  rowIndex: number;
}

// if the row is not defined, return as a period (.)
function isRowDefined(row: string | undefined): string {
  if (row === undefined) return '.';
  return row;
}

// find out where the substring starts and ends for each row
function identifySubstring(row: string, start: number, end: number): string {
  return row.substring(start, end);
}

// remove any numbers from the string
function sanitizeResult(res: string): string {
  return res.replace(REGEX_NUMBERS, '');
}

export function solveDay03Part1(input: string): number {
  /**
   * Step 1: Injest the data
   */
  const datumArray = input.split('\n');

  const possiblePartNumbers: PossiblePartNumber[] = [];
  let partNumberSum = 0;

  /**
   * Step 2: Find the numbers, their starting position, and their row index
   */
  datumArray.forEach((row, index) => {
    for (const number of row.matchAll(REGEX_NUMBERS)) {
      possiblePartNumbers.push({
        value: number[0],
        startIndex: number.index!,
        rowIndex: index,
      });
    }
  });

  /**
   * Step 3: Identify any symbols surrounding numbers.
   */
  possiblePartNumbers.forEach((element) => {
    let allCharacters = '';
    const { value, startIndex: start, rowIndex: row } = element;

    // make sure each row is actually defined
    const topRow = isRowDefined(datumArray[row - 1]);
    const curRow = isRowDefined(datumArray[row]);
    const botRow = isRowDefined(datumArray[row + 1]);

    // concatenate the top, current, bottom strings together
    allCharacters += identifySubstring(topRow, start - 1, start + value.length + 1);
    allCharacters += identifySubstring(curRow, start - 1, start + value.length + 1);
    allCharacters += identifySubstring(botRow, start - 1, start + value.length + 1);

    // remove numbers from the string because they don't matter
    const numbersRemoved = sanitizeResult(allCharacters);

    // test if there is a symbol in the sanitized substring
    const isAPartNumber = REGEX_SYMBOLS.test(numbersRemoved);

    if (isAPartNumber) {
      partNumberSum += parseInt(element.value);
    }
  });

  return partNumberSum;
}

export function solveDay03Part2(input: string): number {
  // TODO: Implement part 2
  return 0;
}
