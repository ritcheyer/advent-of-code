/**
 Function to replace all text-based numbers with their integer equivalents
*/
function findAndReplaceTextNumber(str: string): string {
  const newStr = str
    // replace the overlapping digits
    .replaceAll('zerone', '01')
    .replaceAll('oneight', '18')
    .replaceAll('twone', '21')
    .replaceAll('threeight', '38')
    .replaceAll('fiveight', '58')
    .replaceAll('sevenine', '79')
    .replaceAll('eightwo', '82')
    .replaceAll('eighthree', '83')
    .replaceAll('nineight', '98')

    // replace the single digit numbers
    .replaceAll('zero', '0')
    .replaceAll('one', '1')
    .replaceAll('two', '2')
    .replaceAll('three', '3')
    .replaceAll('four', '4')
    .replaceAll('five', '5')
    .replaceAll('six', '6')
    .replaceAll('seven', '7')
    .replaceAll('eight', '8')
    .replaceAll('nine', '9');

  return newStr;
}

/*
  Given a list of characters, find the first number and skip letters.
*/
const findNumber = (characters: string[]): number | undefined => {
  for (const character of characters) {
    const thisCharacter = parseInt(character);
    if (!isNaN(thisCharacter)) {
      return thisCharacter;
    }
  }

  return undefined;
};

/**
 * Add up the calibration value of every line: its first digit followed by its last digit.
 * @param input - The calibration document, one line per value.
 * @param spelledNumbersCount - Whether spelled-out numbers such as "one" count as digits.
 * @returns The sum of all calibration values.
 */
function sumCalibrationValues(input: string, spelledNumbersCount: boolean): number {
  let value = 0;

  // take in each line of the data and parse for numbers
  input.split('\n').forEach((lineData) => {
    const newLineData = spelledNumbersCount ? findAndReplaceTextNumber(lineData) : lineData;

    // split the line into an array.
    const lineArray = newLineData.split('');

    // Find the first integer
    const firstNumber = findNumber(lineArray);

    // Find the last integer by reversing the line and piping it through the same function
    const lastNumber = findNumber(lineArray.reverse());

    // now that we've found the first and last, create the number
    const thisCalibrationValue = parseInt(`${firstNumber}${lastNumber}`);

    value += thisCalibrationValue;
  });

  return value;
}

export function solveDay01Part1(input: string): number {
  return sumCalibrationValues(input, false);
}

export function solveDay01Part2(input: string): number {
  return sumCalibrationValues(input, true);
}
