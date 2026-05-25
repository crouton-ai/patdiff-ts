/** Node-aware HTML output: implements [mtime] by [stat]ing the file from disk. */

import * as fs from "node:fs";
import * as KernelHtml from "../kernel/html_output.js";
import type * as FileName from "../kernel/file_name.js";
import { realNameExn } from "../kernel/file_name.js";
import { err, ok, type OrError } from "../shared/result.js";
import type { S } from "../kernel/output.js";

export * from "../kernel/html_output.js";

export const nodeMtime: KernelHtml.Mtime = {
  mtime: (file: FileName.FileName): OrError<Date> => {
    try {
      const stats = fs.statSync(realNameExn(file));
      return ok(stats.mtime);
    } catch (e) {
      return err(e instanceof Error ? e : new Error(String(e)));
    }
  },
};

export const withNodeMtime: S = KernelHtml.make(nodeMtime);
