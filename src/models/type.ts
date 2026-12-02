import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the column */
export const Type = {
  Boolean: "BOOLEAN",
  Date: "DATE",
  Datetime: "DATETIME",
  Text: "TEXT",
  Number: "NUMBER",
  Score: "SCORE",
  Email: "EMAIL",
  MultiText: "MULTI-TEXT",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
