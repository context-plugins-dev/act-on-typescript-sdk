import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Pagination strategy to use. Defaults to OFFSET if not specified. */
export const PageStrategy = {
  Offset: "OFFSET",
  Cursor: "CURSOR",
} as const;
export type PageStrategy = (typeof PageStrategy)[keyof typeof PageStrategy] | (string & {});

export const pageStrategySchema: EnumSchema<PageStrategy> = s.enumOf<PageStrategy>(PageStrategy);
