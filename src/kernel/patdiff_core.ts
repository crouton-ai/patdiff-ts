/** Patdiff core: top-level diff/refine/render pipeline. See [patdiff_core_intf.ts] for
 *  the public interface and [patdiff_core/] for the implementation split. */

export {
  defaultContext,
  defaultLineBigEnough,
  defaultWordBigEnough,
  explode,
  make,
  removeWs,
  withoutUnix,
  type WordOrNewline,
} from "./patdiff_core/index.js";

export type {
  ExplodedToken,
  OutputImpls,
  PatdiffCore,
  PatdiffCoreS,
  StructuredHunks,
  StructuredLine,
} from "./patdiff_core_intf.js";
