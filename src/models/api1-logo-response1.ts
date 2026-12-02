import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1LogoResponse1 = {
  status?: string;
  message?: string;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1LogoResponse1Schema: Schema<Api1LogoResponse1> = s.object<Api1LogoResponse1>(
  {
    status: s.optional(s.string()),
    message: s.optional(s.string()),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
