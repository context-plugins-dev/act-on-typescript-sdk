import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** See "What's Next" for information on segmentation types. */
export const Type2 = {
  DirectSelect: "DIRECT_SELECT",
  Query: "QUERY",
  Search: "SEARCH",
} as const;
export type Type2 = (typeof Type2)[keyof typeof Type2] | (string & {});

export const type2Schema: EnumSchema<Type2> = s.enumOf<Type2>(Type2);
