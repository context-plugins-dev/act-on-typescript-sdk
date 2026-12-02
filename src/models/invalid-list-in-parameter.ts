import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidListInParameter = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidListInParameterSchema: Schema<InvalidListInParameter> = s.object<InvalidListInParameter>(
  {
    errorCode: s.defaulted(s.int(), 0),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
