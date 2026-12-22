# Day 5

## Part 1

### Part 1 - Notes

```plaintext
// example:
[5][*3][/4]

start: 0
[5]:   0 => 5 (drop a leading zero)
[*3]:  5 => 15
[/4]:  15 => 3 (rounded down)
```

| Button | What it does | Example / Code |
| --- | --- | --- |
| `A` | represents a value printed on the button | `0-9` |
| `[A]` | appends to the displayed value; if displayed value is `0` it is replaced with `A` | `0[1] => 1`<br>`1[1] => 11`<br><br>``Number(`${n}${A}`)`` |
| `[/A]` | divides by `A`, rounded down | `100[/3] => 33`<br>`33[/3] => 11`<br><br>`Math.floor(n / A)` |
| `[*A]` | multiplies by `A` | `0[*12] => 0`<br>`25[*12] => 300`<br><br>`n * A` |
| `[A->B]` | switches all instances of A to B | `4242[4->7] => 7272`<br>`100[0->5] => 155`<br><br>`Number(n.toString().replaceAll(A.toString(), B.toString()))` |
| `[oct]` | changes current value to its octal representation | `20[oct] => 24`<br>`24[oct] => 30`<br><br>`Number(n.toString(8))` |
| `[bksp]` | removes the rightmost digit | `57[bksp] => 5`<br>`5[bksp] => 0`<br><br>`divide(n, 10)` |

#### `[*A]` Multiplication

```typescript
const multiply = (a: number, b: number): number => Number(a*b);
```

#### `[/A]` Division

```typescript
const divide = (a: number, b: number): number => Math.floor(a/b);
```

#### `[bksp]` (remove rightmost digit)

```typescript
const removeNumber = (num: number): number => divide(num, 10);
```

#### `[oct]` octal

```typescript
const octal = (num: number): number => Number((num).toString(8));
```

#### `[A]` Append

```typescript
const appendNumber = (num: number, toAppend: number): number => Number(`${num}${toAppend}`);
```

#### `[A->B]` Replace

```typescript
const replaceAllDigits = (num: number, target: number, replacement: number): number =>
  Number(num.toString().replaceAll(target.toString(), replacement.toString()));
```
**Hints from Claude Code (not my own notes):**

- Restate each button type in your own words as "number in, number out." Which ones are easier to do on the number, and which on its digits as a string?
- Parsing: each button has its own shape. How can you tell the types apart, and pull out `A` and `B` where they exist?
- Watch the special cases the puzzle spells out for a display of 0, and ask what a result like `"00"` or `"07"` should become as a number.
- "At most three presses" includes zero, one and two presses. How will you make sure the shorter sequences count too?
- Think in rounds: from everything reachable after `n` presses, what is reachable after `n + 1`? What data structure keeps each number only once?
- Check one round at a time on the example: after one press, after two, and after three, against the list the puzzle gives, then the sum, then Real.
- Look ahead: if a later part allows more presses, how big could the numbers get, and how many would there be?

### Part 1 - Pseudo-code

```typescript
// parse buttons into objects:
// {operator: 'multiply', a: 12}
// send object to a function
// function is a switch on 'operator'

type Operator = 'multiply' | 'divide' | 'bksp' | 'octal' | 'append' | 'replace';

type Button = {
  operator: Operator;
  a?: number;
  b?: number;
}

function calculate (display: number, button: Button): number {
  const { operator, a, b} = button;
  switch (operator) {
    case 'multiply':
      return display * a!;
    case 'divide':
      // unlikely given our inputs, but guarding anyway
      if (a! === 0) {
        throw new Error('Cannot divide by zero.');
      }
      return Math.floor(display/a!);
    case 'bksp':
      return calculate(display, {operator: 'divide', a: 10});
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

const display = 0;

// split on the space
const buttons = input.split(' ')
const buttonObj: Button[] = [];

// loop over the buttons, performing actions for each
for (const button of buttons) {
  const buttonText = button.slice(1, -1) // slice off the brackes [ ... ]

  let operator: Operator;
  let a = 0;
  let b = 0;

  // Write if / else if's
  if buttonText starts with *
    operator = 'multiply';
    a = Number(buttonText.slice(1))
  else if buttonText starts with /
    operator = 'divide';
    a = Number(buttonText.slice(1))
  else if buttonText === oct
    operator = 'octal';
  else if buttonText === bksp
    operator = 'bksp';
  else if buttonText includes ->
    operator = 'replace';
    [a, b] = buttonText.split('->').map(Number);

  else
    operator = 'append'
    a = Number(buttonText);

  // Turn buttonText into a Button object
  buttonObj.push({operator,a,b})
}

// Adding to a Set so it can all be added up
const seenSet = new Set<number>([0]) // starting with 0

let currentSet = new Set<number>([0]) // the current

for (let i = 0; i < 3; i++) {
  const next = new Set<number>() // the next

  for (const display of currentSet) {
    for (const button of buttonObj) {
      const result = calculate(display,button)
      next.add(result)
      seenSet.add(result)
    }
  }
  currentSet = next;

}

let sum=0;
for (const n of seenSet) {
  sum+=n
}





```

## Part 2

### Part 2 - Notes

**Hints from Claude Code (not my own notes):**

- The four-digit cap: if a press would go past four digits, the button does nothing. What should `calculate` (or the code around it) give back in that case, and where does the check belong?
- "Any number of presses": the rounds loop runs a fixed number of times. When can you safely stop instead? What does a round look like that can't possibly find anything new?
- What goes in `current`: should it hold numbers you've already seen in an earlier round?
- Will it finish? With the cap, what's the largest number of distinct displays there could ever be?
- Reuse: most of Part 1 carries over. Which pieces change, and could both parts share the rest?
- Check in order: the example against its expected answer, then Real.

### Part 2 - Pseudo-code

```typescript



```

