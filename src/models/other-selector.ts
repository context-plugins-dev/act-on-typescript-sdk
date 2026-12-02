import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Selection strategy for joined data when duplicates exist. If not provided, defaults to 'last' */
export const OtherSelector = {
  First: "first",
  Last: "last",
} as const;
export type OtherSelector = (typeof OtherSelector)[keyof typeof OtherSelector] | (string & {});

export const otherSelectorSchema: EnumSchema<OtherSelector> = s.enumOf<OtherSelector>(OtherSelector);
