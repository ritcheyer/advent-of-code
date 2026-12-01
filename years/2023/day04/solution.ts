export function solveDay04Part1(input: string): number {
  /**
   * Step 1: Injest the data
   */
  const dataset = input.split('\n');

  /**
   * Step 2: Split the data up into their parts
   */
  let scratchTotal = 0;

  for (const card of dataset) {
    let cardTotal = 0;
    const regex = /(.*):(.*)\|(.*)/g;
    const [scratchCard] = card.matchAll(regex);

    const wins = ' ' + scratchCard[2] + ' ';
    const mine = ' ' + scratchCard[3] + ' ';

    // make an array and remove all the blanks
    const myNumbers = mine.split(' ').filter((e) => e);

    // loop through myNumbers, adding blank spaces before/after the current item so we don't mismatch.
    myNumbers.forEach((item) => {
      const scratched = ' ' + item + ' ';

      // if current item is in the wins string, perform some maths against it
      if (wins.includes(scratched)) cardTotal = cardTotal == 0 ? 1 : cardTotal * 2;
    });

    // now that we have the card total, lets add it to the scratchcard total
    scratchTotal += cardTotal;
  }

  return scratchTotal;
}

export function solveDay04Part2(input: string): number {
  // TODO: Implement part 2
  return 0;
}
