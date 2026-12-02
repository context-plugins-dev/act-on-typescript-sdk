import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Strategy for handling duplicates. If not provided, defaults to 'noJoinFieldsDuplicates for Custom
 * Objects with 'one-to-one' relationship and 'noActOnContactsJoinFieldsDuplicates' for
 * 'one-to-many' relationship
 */
export const Duplicates = {
  Allow: "allow",
  NoOtherJoinFieldsDuplicates: "noOtherJoinFieldsDuplicates",
  NoBaseJoinFieldsDuplicates: "noBaseJoinFieldsDuplicates",
  NoJoinFieldsDuplicates: "noJoinFieldsDuplicates",
} as const;
export type Duplicates = (typeof Duplicates)[keyof typeof Duplicates] | (string & {});

export const duplicatesSchema: EnumSchema<Duplicates> = s.enumOf<Duplicates>(Duplicates);
