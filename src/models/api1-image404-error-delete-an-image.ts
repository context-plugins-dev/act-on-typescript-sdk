import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1Image404ErrorDeleteAnImage = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1Image404ErrorDeleteAnImageSchema: Schema<Api1Image404ErrorDeleteAnImage> =
  s.object<Api1Image404ErrorDeleteAnImage>(
    {
      errorCode: s.defaulted(s.int(), 0),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
