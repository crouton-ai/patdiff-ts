import { describe, expect, it } from "vitest";

import { Hunk } from "./hunk.js";
import { String as PatienceString } from "./patience_diff.js";

// Deterministic LCG for reproducible property testing.
function mulberry32(seed: number): () => number {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function genCase(rand: () => number): {
  prev: string[];
  next: string[];
  context: number;
} {
  const lines = ["apple", "banana", "cherry", "dog", "egg", "fish"];
  const context = 1 + Math.floor(rand() * 10);
  const prevLen = 30 + Math.floor(rand() * 31);
  const nextLen = 30 + Math.floor(rand() * 31);
  const prev: string[] = [];
  for (let i = 0; i < prevLen; i++) {
    prev.push(lines[Math.floor(rand() * lines.length)]!);
  }
  const next: string[] = [];
  for (let i = 0; i < nextLen; i++) {
    next.push(lines[Math.floor(rand() * lines.length)]!);
  }
  return { prev, next, context };
}

describe("limit_infinite_context_hunk_to_context", () => {
  it("matches get_hunks with finite context (property)", () => {
    const rand = mulberry32(0xc0ffee);
    for (let trial = 0; trial < 200; trial++) {
      const { prev, next, context } = genCase(rand);
      const finiteHunks = PatienceString.getHunks({
        transform: (x: string) => x,
        context,
        prev,
        next,
      });
      const infiniteHunks = PatienceString.getHunks({
        transform: (x: string) => x,
        context: -1,
        prev,
        next,
      });
      // The infinite-context call always returns exactly one hunk.
      expect(infiniteHunks.length).toBe(1);
      const limited = Hunk.limitInfiniteContextHunkToContext(
        infiniteHunks[0]!,
        context,
      );
      expect(limited).toEqual(finiteHunks);
    }
  });
});
