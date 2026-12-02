import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1Logo400Error = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1Logo400ErrorSchema: Schema<Api1Logo400Error> = s.object<Api1Logo400Error>(
  {
    errorCode: s.defaulted(s.int(), 0),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
