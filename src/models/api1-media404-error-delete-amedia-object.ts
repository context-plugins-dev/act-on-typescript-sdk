import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1Media404ErrorDeleteAMediaObject = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1Media404ErrorDeleteAMediaObjectSchema: Schema<Api1Media404ErrorDeleteAMediaObject> =
  s.object<Api1Media404ErrorDeleteAMediaObject>(
    {
      errorCode: s.defaulted(s.int(), 0),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
