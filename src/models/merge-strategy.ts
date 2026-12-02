import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The merge strategy to use for the import */
export const MergeStrategy = {
  Email: "EMAIL",
  ExternalId: "EXTERNAL_ID",
} as const;
export type MergeStrategy = (typeof MergeStrategy)[keyof typeof MergeStrategy] | (string & {});

export const mergeStrategySchema: EnumSchema<MergeStrategy> = s.enumOf<MergeStrategy>(MergeStrategy);
