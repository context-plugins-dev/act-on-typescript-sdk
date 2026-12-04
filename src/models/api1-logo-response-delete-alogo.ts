import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1LogoResponseDeleteALogo = {
  status?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1LogoResponseDeleteALogoSchema: Schema<Api1LogoResponseDeleteALogo> =
  s.object<Api1LogoResponseDeleteALogo>(
    {
      status: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
