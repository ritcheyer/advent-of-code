# Day XX

## Part 1

### Part 1 - Notes

1 machine per line

Machine initialization procedure has 3 parts:

- [indicator lights]      [.##..#.]
- (wiring schematics)     (1,3,...)
- {joltage requirements}  {3,5,4,7}

Each procedure is made up of:

- 1 indicator light
- 1+ schematics
- 1 joltage requirement

`.` means off
`#` means on

All indicator lights are off by default.

[.##.] means the following:

1. 4 indicator lights that are all off to start but should be:
    1. off
    2. on
    3. on
    4. off

A wiring schematic of `(0,3,4)` means

- Toggling the 1st, 4th, and 5th indicator light.

Given the above, and the following indicator lights:

- This `[#.....]` would toggle to
- This `[...##.]`

Can ignore for now the joltage requirements as they are not needed.

Toggle lights to match the diagram with the fewest number of button presses.

Edge cases to consider:

1. if every light in the diagram is off (`.`), then the number of presses is 0; no need to parse.
2. the only button presses that matter are 0 (don't do anything) or 1 (toggle the light).
3. parse multi-digit indices (split on the `,`. e.g., `(0,10,12)`).
4. parse single-digit indices (e.g., `(3)`).

Store the lowest number of button presses for later addition.

### Part 1 - Pseudo-code

```typescript
// given this machine:
// [.##.] (3) (1,3) (2) (2,3) (0,2) (0,1)
// For example, pressing (0,2) and (0,1):
// 2 button presses (this is what you count)
// 4 light toggles happen (0 twice, 1 once, 2 once) - but you don't count this
// So your goal for each machine:
// Step 1: parse the input into: machines
// Step 2: parse the machines into 3 parts: lights, schematics, joltages
// Step 3: Find all combinations of buttons that produce the target state
// Step 3a: If lights are all off, there's nothing to do, so we can skip
// Step 3b: If the solution is found, move on to the next (e.g., stop looking)
// Step 4: Count how many buttons were pressed in each valid combination
// Step 5: Keep the minimum button count
// Step 6: Sum that minimum across all machines


for size = 0 to numButtons:
    for each combination of `size` buttons:
        if combination produces target:
            return size  // that's your minimum!
```

## Part 2

### Part 2 - Notes

### Part 2 - Pseudo-code

```typescript

```
