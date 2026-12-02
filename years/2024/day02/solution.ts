function difference(a: number, b: number): number {
  return Math.abs(a - b);
}

const isSetSafe = (
  current: number,
  next: number | undefined,
  initialDirection: string,
): boolean => {
  if (next === undefined) return true;

  // Eliminate pairs if the difference is 0 OR
  // Eliminate pairs if the difference is greater than 3
  if (difference(current, next) === 0 || difference(current, next) > 3) {
    return false;
  }

  // Eliminate pairs if the direction changes
  const currentDirection = current - next > 0 ? 'down' : 'up';
  if (initialDirection !== currentDirection) {
    return false;
  }
  return true;
};

const isRowSafe = (row: number[]): boolean => {
  const setDirection = row[0] > row[1] ? 'down' : 'up';
  for (let y = 0; y < row.length; y++) {
    const current = row[y];
    const next = row[y + 1];

    if (!isSetSafe(current, next, setDirection)) return false;
  }
  return true;
};

const parseRows = (input: string): number[][] =>
  input.split('\n').map((line) => line.split(' ').map(Number));

export function solveDay02Part1(input: string): number {
  let safeReports = 0;

  for (const row of parseRows(input)) {
    if (isRowSafe(row)) {
      safeReports++;
    }
  }

  return safeReports;
}

export function solveDay02Part2(input: string): number {
  let safeReports = 0;

  for (const row of parseRows(input)) {
    if (isRowSafe(row)) {
      safeReports++;
    } else {
      /**
       * can i remove 1 value from the array and check if the array is still safe?
       */
      for (let z = 0; z < row.length; z++) {
        const rowCopy = [...row];
        rowCopy.splice(z, 1);

        if (isRowSafe(rowCopy)) {
          safeReports++;
          break;
        }
      }
    }
  }

  return safeReports;
}
