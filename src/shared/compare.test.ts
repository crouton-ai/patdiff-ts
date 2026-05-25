import { describe, expect, it } from "vitest";
import { compareLex, compareNumbers, compareStrings } from "./compare.js";

describe("compareStrings", () => {
  it("orders alphabetically", () => {
    expect(["b", "a", "c"].slice().sort(compareStrings)).toEqual([
      "a",
      "b",
      "c",
    ]);
  });

  it("returns 0 on equal", () => {
    expect(compareStrings("x", "x")).toBe(0);
  });
});

describe("compareNumbers", () => {
  it("orders numerically", () => {
    expect([10, 2, 1].slice().sort(compareNumbers)).toEqual([1, 2, 10]);
  });

  it("handles negatives", () => {
    expect(compareNumbers(-5, 5)).toBeLessThan(0);
  });
});

describe("compareLex", () => {
  it("compares arrays element-wise", () => {
    const cmp = compareLex(compareNumbers);
    expect(cmp([1, 2, 3], [1, 2, 4])).toBeLessThan(0);
    expect(cmp([1, 2, 3], [1, 2, 3])).toBe(0);
    expect(cmp([1, 2, 4], [1, 2, 3])).toBeGreaterThan(0);
  });

  it("shorter array is smaller when prefix matches", () => {
    const cmp = compareLex(compareNumbers);
    expect(cmp([1, 2], [1, 2, 3])).toBeLessThan(0);
    expect(cmp([1, 2, 3], [1, 2])).toBeGreaterThan(0);
  });

  it("works for strings", () => {
    const cmp = compareLex(compareStrings);
    expect(cmp(["a", "b"], ["a", "c"])).toBeLessThan(0);
  });
});
