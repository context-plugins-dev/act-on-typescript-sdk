import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ImageResponseDeleteAnImage = {
  status?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ImageResponseDeleteAnImageSchema: Schema<Api1ImageResponseDeleteAnImage> =
  s.object<Api1ImageResponseDeleteAnImage>(
    {
      status: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
