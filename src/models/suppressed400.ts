import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Suppressed400 = {
  /** @default true */
  success?: boolean;
  message?: string;
  suppressedRecipients?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suppressed400Schema: Schema<Suppressed400> = s.object<Suppressed400>(
  {
    success: s.defaulted(s.boolean(), true),
    message: s.optional(s.string()),
    suppressedRecipients: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
