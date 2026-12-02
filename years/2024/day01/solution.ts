/**
 * Split each line into its left and right numbers, then sort both lists.
 * @param input - Lines of two numbers separated by three spaces.
 * @returns The sorted left list and the sorted right list.
 */
function parseSortedColumns(input: string): [number[], number[]] {
  const leftSideArray: number[] = [];
  const rightSideArray: number[] = [];

  // convert the strings to numbers and push them into new arrays
  for (const line of input.split('\n')) {
    const digit = line.split('   ');
    leftSideArray.push(Number(digit[0]));
    rightSideArray.push(Number(digit[1]));
  }

  // sort the arrays
  leftSideArray.sort();
  rightSideArray.sort();

  return [leftSideArray, rightSideArray];
}

export function solveDay01Part1(input: string): number {
  const [leftSideArray, rightSideArray] = parseSortedColumns(input);

  let sum = 0;
  // find the difference between the pairs
  for (let i = 0; i < leftSideArray.length; i++) {
    sum += Math.abs(leftSideArray[i] - rightSideArray[i]);
  }

  return sum;
}

export function solveDay01Part2(input: string): number {
  const [leftSideArray, rightSideArray] = parseSortedColumns(input);

  let sum = 0;
  // Add every number from the left list that matches a number in the right list.
  for (const rightNumber of rightSideArray) {
    for (const leftNumber of leftSideArray) {
      if (leftNumber === rightNumber) {
        sum += leftNumber;
      }
    }
  }

  return sum;
}
