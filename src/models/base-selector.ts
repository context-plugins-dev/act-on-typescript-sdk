import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Selection strategy for the base data when duplicates exist. If not provided, defaults to 'last'
 */
export const BaseSelector = {
  First: "first",
  Last: "last",
} as const;
export type BaseSelector = (typeof BaseSelector)[keyof typeof BaseSelector] | (string & {});

export const baseSelectorSchema: EnumSchema<BaseSelector> = s.enumOf<BaseSelector>(BaseSelector);
