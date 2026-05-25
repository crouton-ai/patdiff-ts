import { describe, expect, it } from "vitest";
import {
  arrayEquals,
  drop,
  groupBy,
  last,
  partition,
  range,
  splitAt,
  take,
  unzip,
  zip,
} from "./array_util.js";

describe("range", () => {
  it("basic", () => {
    expect(range(0, 5)).toEqual([0, 1, 2, 3, 4]);
    expect(range(2, 5)).toEqual([2, 3, 4]);
  });

  it("empty when stop <= start", () => {
    expect(range(5, 5)).toEqual([]);
    expect(range(5, 2)).toEqual([]);
  });
});

describe("last", () => {
  it("returns last element", () => {
    expect(last([1, 2, 3])).toBe(3);
  });

  it("undefined for empty", () => {
    expect(last([])).toBeUndefined();
  });
});

describe("groupBy", () => {
  it("groups by key", () => {
    const result = groupBy([1, 2, 3, 4, 5], (n) => n % 2);
    expect(result.get(0)).toEqual([2, 4]);
    expect(result.get(1)).toEqual([1, 3, 5]);
  });
});

describe("partition", () => {
  it("splits into yes / no", () => {
    const [evens, odds] = partition([1, 2, 3, 4], (n) => n % 2 === 0);
    expect(evens).toEqual([2, 4]);
    expect(odds).toEqual([1, 3]);
  });
});

describe("take / drop / splitAt", () => {
  it("take", () => {
    expect(take([1, 2, 3, 4], 2)).toEqual([1, 2]);
    expect(take([1, 2], 5)).toEqual([1, 2]);
    expect(take([1, 2], 0)).toEqual([]);
    expect(take([1, 2], -1)).toEqual([]);
  });

  it("drop", () => {
    expect(drop([1, 2, 3, 4], 2)).toEqual([3, 4]);
    expect(drop([1, 2], 5)).toEqual([]);
    expect(drop([1, 2], -1)).toEqual([1, 2]);
  });

  it("splitAt", () => {
    expect(splitAt([1, 2, 3, 4], 2)).toEqual([
      [1, 2],
      [3, 4],
    ]);
    expect(splitAt([1, 2], 5)).toEqual([[1, 2], []]);
  });
});

describe("zip / unzip", () => {
  it("zip truncates to shorter", () => {
    expect(zip([1, 2, 3], ["a", "b"])).toEqual([
      [1, "a"],
      [2, "b"],
    ]);
  });

  it("unzip splits pairs", () => {
    const [a, b] = unzip([
      [1, "a"],
      [2, "b"],
    ] as const);
    expect(a).toEqual([1, 2]);
    expect(b).toEqual(["a", "b"]);
  });

  it("zip then unzip round-trips", () => {
    const a = [1, 2, 3];
    const b = ["x", "y", "z"];
    const [a2, b2] = unzip(zip(a, b));
    expect(a2).toEqual(a);
    expect(b2).toEqual(b);
  });
});

describe("arrayEquals", () => {
  it("default Object.is equality", () => {
    expect(arrayEquals([1, 2, 3], [1, 2, 3])).toBe(true);
    expect(arrayEquals([1, 2], [1, 2, 3])).toBe(false);
    expect(arrayEquals([1, 2], [1, 3])).toBe(false);
  });

  it("custom equality", () => {
    const eq = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
    expect(arrayEquals(["A", "B"], ["a", "b"], eq)).toBe(true);
  });
});
