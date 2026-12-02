import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EteV1EmailResponse = {
  /** @default true */
  success?: boolean;
  message?: string;
  suppressedRecipients?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eteV1EmailResponseSchema: Schema<EteV1EmailResponse> = s.object<EteV1EmailResponse>(
  {
    success: s.defaulted(s.boolean(), true),
    message: s.optional(s.string()),
    suppressedRecipients: s.optional(s.array(s.record(s.string(), s.unknown()))),
  },
  { additionalProperties: s.json() },
);
