import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An optional attribute to specify CSV delimiter (acknowledging that if you use something other
 * than a comma, the file is no longer a CSV...)
 */
export const Delimiter = {
  Comma: "COMMA",
  SemiColon: "SEMI_COLON",
  Tab: "TAB",
} as const;
export type Delimiter = (typeof Delimiter)[keyof typeof Delimiter] | (string & {});

export const delimiterSchema: EnumSchema<Delimiter> = s.enumOf<Delimiter>(Delimiter);
