export type Comparator<T> = (a: T, b: T) => number;

export const compareStrings: Comparator<string> = (a, b) =>
  a < b ? -1 : a > b ? 1 : 0;

export const compareNumbers: Comparator<number> = (a, b) => a - b;

export const compareLex =
  <T>(cmp: Comparator<T>): Comparator<readonly T[]> =>
  (a, b) => {
    const len = Math.min(a.length, b.length);
    for (let i = 0; i < len; i++) {
      const x = a[i]!;
      const y = b[i]!;
      const c = cmp(x, y);
      if (c !== 0) return c;
    }
    return a.length - b.length;
  };
