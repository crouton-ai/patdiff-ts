import type { Hunk } from "../patience_diff/hunk.js";
import type { Configuration } from "./configuration.js";
import type { DiffInput } from "./diff_input.js";

export type DiffResult =
  | { readonly kind: "Different"; readonly value: string }
  | { readonly kind: "Same" };

export type StructuredLine = readonly ["Next" | "Prev" | "Same", string];

export type CompareLinesResult =
  | { readonly kind: "Hunks"; readonly hunks: readonly Hunk<string>[] }
  | {
      readonly kind: "StructuredHunks";
      readonly hunks: readonly Hunk<readonly StructuredLine[]>[];
    };

export type CompareCoreS = {
  diffStrings: (args: {
    printGlobalHeader?: boolean;
    config: Configuration;
    prev: DiffInput;
    next: DiffInput;
  }) => DiffResult;

  compareLines: (args: {
    config: Configuration;
    prev: readonly string[];
    next: readonly string[];
  }) => CompareLinesResult;
};

export type CompareCore = {
  withoutUnix: CompareCoreS;
};
