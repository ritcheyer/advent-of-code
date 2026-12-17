# Day 3

## Part 1

### Part 1 - Notes

**My notes**
using parsegrid i have an array of coordinates.

**Exit early if:**
* if no trees (#) in the row, skip row
* if last row in set, stop counting

for each row in example
  traverse row, looking for first tree (#)
    if no tree found, go to next row (indexOf("#"))
      return

    rowIndex = gridRow
    leftIndex = rowPosition

    traverse row to next tree (#) is found

      if rowIndex + bottomRowIndex is > grid height
        return // the calculated square is bigger than the grid height

      if no tree in row
        reset rowIndex, leftIndex
        return // there aren't any trees

      store rightIndex
      store rightIndex - leftIndex as bottomRowIndex

      if (
        (rowIndex,leftIndex) !== '#' && 
        (rowIndex,rightIndex) !== '#' && 
        (bottomRowIndex,leftIndex) !== '#' && 
        (bottomRowIndex,rightIndex) !== '#'
      )
        reset all indices
      else
        totalSquares++

For a pair in row r at columns a (left) and b (right), the square is d = b - a rows down:
r = row
a = left
b = right
d = rows down

(r, a)   (r, b)      <- the pair, a < b
(r+d, a) (r+d, b)    <- the two lookups, both below

if (r+d, a) (r+d, b) both have trees (#), then we have identified a square


0. if a row has no trees (#), skip entirely
1. if last row in parsegrid, skip (squares cannot start if there isn't anything left)
2. find the 1st tree (#) in the first row.
3. store as topLeftCoord (0,0)
4. traverse the row until the 2nd tree (#) is found
5. store as the topRightCoord (0,2)
6. there is now a distance measure between 2 coords
7. from there, check if there is a tree (#) in the bottomRightCoord (2,2)
8. if tree (#) check if there is a tree (#) in the bottomLeftCoord (2,0)
9. if all 4 coords have trees (#), increment total squares
10. go back to topRightCoord and continue
11. if at the end of the first row, move to 2nd row and repeat.


**Hints from Claude Code (not my own notes):**

- Choose a representation: a character grid (`parseGrid`) or a set of tree coordinates. Which one makes "is there a tree at row r, column c?" easy?
- Only the four corners matter. Trees anywhere else, on the sides or inside, don't change a square.
- What is the least you need to name one grid-aligned square?
- Count each square once, not once per corner.
- Estimate first: how many candidate squares does your real map have, and what does each test cost?
- Test the full-grid example by hand. Why does it give the count the puzzle says?
- Check in order: the active example, then the other maps, then Real.

### Part 1 - Pseudo-code

```typescript
```

## Part 2

### Part 2 - Notes

going around a leaning square, the corners in order are tree 1, tree 2, corner 3, and corner 4, each as (row, col).

each move between neighbors is (down, right):
```plaintext
tree 1 -> tree 2:      ( a,  b)  ->  ( b, -a)
tree 2 -> corner 3:    ( b, -a)  ->  (-a, -b)
corner 3 -> corner 4:  (-a, -b)  ->  (-b,  a)
corner 4 -> tree 1:    (-b,  a)
```

* the old 'right' becomes the new 'down'.
* if one move is (down, right) = (a, b), the next move is (b, −a)

```plaintext
tree 1 = (row1, col1)
tree 2 = (row2, col2)
move = (a, b) = (row2 - row1, col2 - col1)
turned move = (b, -a)

corner 3 = tree 2 + turned move = (row2 + b, col2 - a)
corner 4 = tree 1 + turned move = (row1 + b, col1 - a)
```

use optional chaining (`grid[row]?.[col]`) to make sure the square fits on the grid. if it's not on the grid, then it's not a tree, and if it's not a tree then it doesn't get included in total forests.

tree2 may not be on the same row as tree1.


**Hints from Claude Code (not my own notes):**

- Two corners fix the other two. Given one side of a square, where must the other two corners be? Think about turning that side by a quarter turn.
- The other corners have to land on whole grid cells, inside the grid.
- Count each square once. A rotated square has four sides, so decide how to avoid counting it four times.
- Part 1 is a special case of this, so the un-rotated squares should still come out the same.
- Estimate first: count the trees in your real map, then work out how many pairs that makes.
- Test with the full-grid example, since its count is large and easy to get wrong.

### Part 2 - Pseudo-code

```typescript

```

