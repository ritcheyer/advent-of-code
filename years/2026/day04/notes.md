# Day 4

## Part 1

1. each line of the puzzle is a barcode.
2. barcodes are a list of 6 colors: roygbv.
3. an undetermined color is replaced with a `?`.

Example Problem:

```plaintext
Given:   r?g?r?
         012345
Testing: length 2 (XY)
```

- when testing a length of 2 known repeated characters, spot 0, 2, 4 have to be the same.
- when testing a length of 3 known repeated characters, spot 0, 3 have to be the same.
...

- For each line, try lengths from small to large and stop at the first one that works.
- The full length always works.
- A length works if no slot i % len holds two different known colors.
- Add up the results.

### Part 1 - Notes

**Hints from Claude Code (not my own notes):**

- Restate it in your own words: what must be true of the characters at position `i` and position `i + len` if a barcode is a short pattern repeated?
- A `?` agrees with anything. What does that say about which positions have to match each other?
- There is always an answer for any barcode, so think about the largest length you would ever need to try, and which order to try the lengths in.
- To test one candidate length, ask which positions land on the same spot in the pattern. How can you group them?
- Do each barcode on its own, then add up the results.
- Estimate first: look at how long your real barcodes are and how many there are, to see whether the direct approach is fast enough.
- Check in order: each barcode in the example against the count the puzzle gives for it, then the total, then Real.

### Part 1 - Pseudo-code

```typescript
/**
 * For each line, try lengths from small to large and stop at the first one that works.
 * The full length always works.
 * A length works if no slot i % len holds two different known colors.
 * Add up the results.
 */

total = 0
for barcode of parseLines(input):
  for len from 1 to barcode.length:
    slots = new Map            // slot -> known color
    ok = true
    for i from 0 to barcode.length - 1:
      if barcode[i] is '?': skip
      slot = i % len
      if slot not in slots: store barcode[i]
      else if slots[slot] != barcode[i]: ok = false, stop
    if ok: total += len, stop  // first length that works is the smallest
return total
```

## Part 2

### Part 2 - Notes

**Hints from Claude Code (not my own notes):**

- Input: Part 1 split the input into lines. What do you need to do with those lines this time, before you check anything?
- Reuse: once you have one long barcode, how is the check different from Part 1? If it's the same, consider pulling Part 1's inner logic into a helper that takes one barcode and returns its minimum length, so both parts can call it.
- Estimate first: the real input becomes one very long barcode. In the worst case, how much work is "every length × every position"? How much does the early `break` on a conflict help?
- Check in order: the Part 2 example against its expected answer, then Real.

### Part 2 - Pseudo-code

```typescript
// Refactor: move Part 1's len + i loops into a helper both parts call
minLength(barcode):
  for len from 1 to barcode.length:
    slots = new Map            // slot -> known color
    ok = true
    for i from 0 to barcode.length - 1:
      if barcode[i] is '?': skip
      slot = i % len
      if slot not in slots: store barcode[i]
      else if slots[slot] != barcode[i]: ok = false, stop
    if ok: return len
  return barcode.length        // full length always works

// Part 1 becomes
total = 0
for barcode of parseLines(input):
  total += minLength(barcode)
return total

// Part 2: the whole input is one barcode
barcode = parseLines(input).join('')
return minLength(barcode)
```

