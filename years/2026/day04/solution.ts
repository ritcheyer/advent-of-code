import { parseLines } from '@/utils/parse';

function minLength(barcode: string): number {
  for (let len = 1; len <= barcode.length; len++) {
    // Define key and value types using generics: Map<KeyType, ValueType>
    const barcodeChars = new Map<number, string>();

    let ok = true;

    /**
     * i == barcode index
     * slot is the index of the repeating pattern, i % len
     *
     * Example:
     * With len 3, the pattern is XYZ, the slots are: 0 (X), 1 (Y), and 2 (Z).
     * Every barcode position maps onto one of those three:
     * i:     0 1 2 3 4 5 6 7
     * slot:  0 1 2 0 1 2 0 1
     *
     * Map is keyed by slots because positions in the same slot have to be the same color.
     */

    for (let i = 0; i <= barcode.length - 1; i++) {
      const slot = i % len;
      const char = barcode[i];

      // if char is a ? we can skip it.
      if (char === '?') continue;

      // If not already in the Map, add the character
      if (!barcodeChars.has(slot)) barcodeChars.set(slot, char);

      // If the slot is not the same as the character, stop
      if (barcodeChars.get(slot) !== char) {
        ok = false;
        break;
      }
    }

    if (ok) return len;
  }
  return barcode.length;
}

export function solveDay04Part1(input: string): number {
  const barcodes = parseLines(input);

  let total = 0;

  for (const barcode of barcodes) {
    total += minLength(barcode);
  }

  return total;
}

export function solveDay04Part2(input: string): number {
  // remove line breaks and run with the same program
  // to sort and find the minimum length
  return minLength(parseLines(input).join(''));
}
