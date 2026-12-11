# Day 2

## Part 1

### Part 1 - Notes

Track:

* The track is just 6 characters and the robot will loop on it until the end of the puzzle input.
* Build this as an object: waypoints = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 }

Robot Position:

* The robot's position is an index from 0 to 5.
* Starts at 0
* Updated at every stop
* When the end is reached, go back to the beginning keep counting
* Store position as a static value (0, 1, 2, 3, 4, or 5), that can easily be mapped onto the track object

Edge cases:

1. If the next waypoint is the same as the current position on the track, store a value that denotes 1 complete loop. This assumes there are no repeated characters in the track.

Puzzle Input:

* A string of characters, consisting only of the 6 possible characters in the given track

**Change of direction (written by Claude Code, not my own notes):**

We dropped the index and the lookup. The track is now a generator that cycles forever.

- Why: with an index, every move owns its own wrap-around. Get one wrong and the distances drift. The generator owns the wrap in one small function. The main loop never sees an index.
- What goes away: the robot position, the lookup, and the special rule for the same-color case. The notes above describe the old plan.
- Order: pull the next waypoint, then compare. A same-color instruction in the middle of the program takes a full lap with no special case.
- Still open: the generator's first value is the starting waypoint, not a step. Skip that, and the first instruction comes out wrong. Handle the start once, before reading instructions.
- One generator for the whole run. A new one per instruction sends the robot back to the start every time.

**Hints from Claude Code (not my own notes):**

- Model it as three separate things: the track (a constant that never changes), the program (the puzzle input, one instruction per character), and the robot's position (the only value that changes as it runs).
- Work the puzzle's own example by hand first, and check that your method agrees with each individual step, not only the total.
- Track the state between instructions: at any moment the robot is somewhere in the repeating pattern, so decide what you need to remember from one instruction to the next.
- Look for the edge case where the next color is the same as the one the robot is already on, and decide what distance that should be. A program made of one repeated color is a quick way to test it by hand.
- The pattern repeats forever, so you shouldn't need to build a long string. Think about describing position and distance in a way that works with the repetition directly.
- You need a lookup from each letter to its place in the cycle, so pick a data structure that gives you that.
- Get the main example right first, then try the other programs from the puzzle description, and only then flip to Real.

### Part 1 - Pseudo-code

```typescript

const track = `roygbv`.trim();
const puzzleInput = input
const robotPosition = 0

const waypointIndex: Record<string, number> = Object.fromEntries(
  [...track].map((char, index) => [char, index])
);


```

## Part 2

### Part 2 - Notes

**My notes**

Instructions:
1. Get program
2. Sort program by waypoint (each character)
3. Sort by reverse order of the track.
4. Traverse the track as you did in Part 1
5. Report total

Notes:
Steps 2 and 3 are new to Part 2
Step 4 is the same as in Part 1 so it needs to become a helper function


**Hints from Claude Code (not my own notes):**

- Ask what part of the program matters when the order is up to you, and what part doesn't.
- The puzzle states the strategy: at each step, use the remaining instruction that moves the robot the furthest. The work is expressing that, not discovering it.
- There are never ties. From any waypoint, the six colors give six different distances, so "the furthest available" always has one clear answer.
- State to track: where the robot is, and how many instructions of each color are still unused. At each step, ask which colors still have instructions left and which of them is furthest from here.
- Part 1 already answers "how far from here to this color". Part 2 asks the same question for several candidates, so consider turning that calculation into a helper that both parts call.
- The same-color rule still applies: a color that matches where the robot is standing is a full lap away.
- Hand-trace the puzzle's own first example, write down the counts and the position at each step, then check the other programs from the puzzle description and make sure Part 1 still passes before you flip to Real.

### Part 2 - Pseudo-code

```typescript

```

