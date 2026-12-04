import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1Logo400ErrorModel = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1Logo400ErrorModelSchema: Schema<Api1Logo400ErrorModel> = s.object<Api1Logo400ErrorModel>(
  {
    errorCode: s.defaulted(s.int(), 0),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
