import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1LogoResponseWithStatus = {
  status?: string;
  message?: string;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1LogoResponseWithStatusSchema: Schema<Api1LogoResponseWithStatus> =
  s.object<Api1LogoResponseWithStatus>(
    {
      status: s.optional(s.string()),
      message: s.optional(s.string()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
