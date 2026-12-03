# Day 1

## Part 1

### Part 1 - Notes

1. loop over the list of numbers
2. find all uniques
3. then count all uniques
4. only keep top 3 IDs sorted by quantity
5. multiply them all together
6. return the result

### Part 1 - Pseudo-code

```typescript

const ids = [...new Set(example.split('\n'))]
log ids
const counts = {};


for (const item of ids) {
  counts[item] = (counts[item] || 0) + 1;
}
log counts

```

## Part 2

### Part 2 - Notes

### Part 2 - Pseudo-code

```typescript

```

