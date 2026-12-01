interface Cubes {
  red: number;
  green: number;
  blue: number;
}

// Total number of colored cubes in the bag
const maxCubes: Cubes = {
  red: 12,
  green: 13,
  blue: 14,
};

/**
 * Find the most cubes of each color shown in any set of a game.
 * @param game - One line of the form "Game 1: 3 blue, 4 red; 1 red, 2 green".
 * @returns The game id and the most cubes of each color that were shown at once.
 */
function parseGame(game: string): { id: string; cubesShown: Cubes } {
  const cubesShown: Record<string, number> & Cubes = {
    red: 0,
    green: 0,
    blue: 0,
  };

  // split games on their IDs and the sets
  const [gameNumber, cubesDisplayed] = game.split(':');

  // split game into sets
  const gameSets = cubesDisplayed.split(';');

  for (const set of gameSets) {
    for (const colors of set.split(',').map((item) => item.trim())) {
      const [quantity, color] = colors.split(' ').map((item) => item.trim());
      cubesShown[color] = Math.max(cubesShown[color], Number(quantity));
    }
  }

  const [, id] = gameNumber.split(' ');

  return { id, cubesShown };
}

export function solveDay02Part1(input: string): number {
  // start off at 0 for gameID total
  let gameIdSum = 0;

  for (const game of input.split('\n')) {
    const { id, cubesShown } = parseGame(game);

    const isValid =
      cubesShown.red <= maxCubes.red &&
      cubesShown.green <= maxCubes.green &&
      cubesShown.blue <= maxCubes.blue;

    if (isValid) {
      gameIdSum += parseInt(id);
    }
  }

  return gameIdSum;
}

export function solveDay02Part2(input: string): number {
  // start off at 0 for the power total
  let gamePowerSum = 0;

  for (const game of input.split('\n')) {
    const { cubesShown } = parseGame(game);

    gamePowerSum += cubesShown.red * cubesShown.green * cubesShown.blue;
  }

  return gamePowerSum;
}
