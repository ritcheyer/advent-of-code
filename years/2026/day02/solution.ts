// This is the track the robot follows: a pattern of six waypoints that repeats forever.
const track = `roygbv`.trim();

/**
 * Yields the letters of a string one at a time, wrapping back to the start forever.
 * @param waypoints - The letters to cycle through.
 * @param start - The index of the first letter to yield.
 * @returns A generator that never finishes, unless `waypoints` is empty.
 */
function* cycleLetters(waypoints: string, start: number = 0): Generator<string> {
  if (waypoints.length === 0) return;
  let index = start;

  while (true) {
    yield waypoints[index];
    index = (index + 1) % waypoints.length;
  }
}

/**
 * Adds up how far the robot travels to carry out every instruction in a program.
 * The robot starts on the first waypoint of the track, and each instruction moves it forward to the next waypoint of that color.
 * Each call creates its own generator, so every program starts from the beginning of the track.
 * @param input - The program: one color letter per instruction.
 * @returns The total distance traveled.
 */
const traverseTrackTotal = function (input: string) {
  let total = 0;
  const start = 1;
  const walker = cycleLetters(track, start);

  for (const char of input) {
    let counter = 0;
    while (true) {
      const waypoint = walker.next().value;
      counter++;
      if (waypoint === char) break;
    }
    total += counter;
  }

  return total;
};

/**
 * Totals the distance the robot travels when it follows the program in the order given.
 * @param input - The program: one color letter per instruction.
 * @returns The total distance traveled.
 */
export function solveDay02Part1(input: string): number {
  return traverseTrackTotal(input);
}

/**
 * Totals the distance after reordering the program so each instruction moves the robot as far as possible.
 * Red comes first, then the other colors in reverse track order, with every instruction of a color grouped together.
 * @param input - The program: one color letter per instruction.
 * @returns The total distance traveled by the reordered program.
 */
export function solveDay02Part2(input: string): number {
  // Remove the 'r' from the track
  // Reverse the rest of the track
  // Re-add 'r' to the front
  // This is our guide to ordering the instructions
  const order = `r${track.replace('r', '').split('').reverse().join('')}`;
  const result = input
    .split('')
    .sort((a, b) => order.indexOf(a) - order.indexOf(b))
    .join('');

  return traverseTrackTotal(result);
}
