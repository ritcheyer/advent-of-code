type Operator = 'multiply' | 'divide' | 'bksp' | 'octal' | 'append' | 'replace';

type Btn = {
  operator: Operator;
  a?: number;
  b?: number;
};

/**
 * Turns the text of one button, with its brackets already removed, into a Btn.
 *
 * Each of the symbols mean something different. Here is a mapping.
 * `*`    == multiply
 * `/`    == divide
 * `oct`  == convert to octal
 * `bksp` == remove rightmost
 * `->`   == replace a for b
 * `[a]`  == append
 *
 * @param text - The button text, such as `*8`, `oct`, or `1->9`
 * @returns The button's operator, with `a` and `b` filled in where the button has numbers
 */
function parseBtn(text: string): Btn {
  let operator: Operator;
  let a = 0;
  let b = 0;

  if (text.startsWith('*')) {
    operator = 'multiply';
    a = Number(text.slice(1));
  } else if (text.startsWith('/')) {
    operator = 'divide';
    a = Number(text.slice(1));
  } else if (text === 'oct') {
    operator = 'octal';
  } else if (text === 'bksp') {
    operator = 'bksp';
  } else if (text.includes('->')) {
    operator = 'replace';
    [a, b] = text.split('->').map(Number);
  } else {
    operator = 'append';
    a = Number(text);
  }

  return { operator, a, b };
}

/**
 * Presses one button and works out what the screen shows next.
 *
 * @param display - The number on the screen before the press
 * @param btn - The button being pressed
 * @returns The number on the screen after the press
 */
function calculate(display: number, btn: Btn): number {
  const { operator, a, b } = btn;
  switch (operator) {
    case 'multiply':
      return display * a!;
    case 'divide':
      // unlikely given our inputs, but guarding anyway
      if (a! === 0) {
        throw new Error('Cannot divide by zero.');
      }
      return Math.floor(display / a!);
    case 'bksp':
      return calculate(display, { operator: 'divide', a: 10 });
    case 'octal':
      return Number(display.toString(8));
    case 'append':
      return Number(`${display}${a!}`);
    case 'replace':
      return Number(display.toString().replaceAll(a!.toString(), b!.toString()));
    default:
      throw new Error('nothing correct passed to me.');
  }
}

/**
 * Presses one button on a screen that only shows four digits. A press that would go past 9999 does nothing.
 *
 * @param curr - The number on the screen before the press
 * @param change - The button being pressed
 * @returns The number on the screen after the press, or `curr` if the press would go past four digits
 */
function adjustValueWithLimit(curr: number, change: Btn): number {
  const next = calculate(curr, change);
  return next > 9999 ? curr : next;
}

/**
 * Finds every number reachable from 0 in at most three button presses and adds them up.
 *
 * @param input - The microwave's buttons on one line, separated by spaces
 * @returns The sum of every distinct reachable number
 */
export function solveDay05Part1(input: string): number {
  // split the input on the space
  const btns = input.split(' ');
  const btnObj: Btn[] = [];

  // loop over the btns, performing actions for each
  for (const btn of btns) {
    // slice off the brackets ([...]) and push the rest to the parser
    btnObj.push(parseBtn(btn.slice(1, -1)));
  }

  /**
   * I'm not entirely sure yet what the Sets help me do other than keep track of what I've seen already and removing duplicates.
   */

  // Seeding both 'seen' and 'current' sets with a 0
  const seenSet = new Set<number>([0]);
  let currSet = new Set<number>([0]);

  for (let i = 0; i < 3; i++) {
    const next = new Set<number>(); // the next

    for (const display of currSet) {
      for (const btn of btnObj) {
        const result = calculate(display, btn);
        next.add(result);
        seenSet.add(result);
      }
    }
    currSet = next;
  }

  let sum = 0;
  for (const n of seenSet) {
    sum += n;
  }
  return sum;
}

/**
 * Finds every number reachable from 0 in any number of presses on a four-digit screen and adds them up. Stops when a round finds nothing new.
 *
 * @param input - The microwave's buttons on one line, separated by spaces
 * @returns The sum of every distinct reachable number
 */
export function solveDay05Part2(input: string): number {
  // split the input on the space
  const btns = input.split(' ');
  const btnObj: Btn[] = [];

  // loop over the btns, performing actions for each
  for (const btn of btns) {
    // slice off the brackets ([...]) and push the rest to the parser
    btnObj.push(parseBtn(btn.slice(1, -1)));
  }

  /**
   * I'm not entirely sure yet what the Sets help me do other than keep track of what I've seen already and removing duplicates.
   */

  // Seeding both 'seen' and 'current' sets with a 0
  const seenSet = new Set<number>([0]);
  let currSet = new Set<number>([0]);

  while (currSet.size > 0) {
    const next = new Set<number>(); // the next

    for (const display of currSet) {
      for (const btn of btnObj) {
        const result = adjustValueWithLimit(display, btn);

        if (!seenSet.has(result)) {
          next.add(result);
          seenSet.add(result);
        }
      }
    }
    currSet = next;
  }

  let sum = 0;
  for (const n of seenSet) {
    sum += n;
  }
  return sum;
}
