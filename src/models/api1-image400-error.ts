import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1Image400Error = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1Image400ErrorSchema: Schema<Api1Image400Error> = s.object<Api1Image400Error>(
  {
    errorCode: s.defaulted(s.int(), 0),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
