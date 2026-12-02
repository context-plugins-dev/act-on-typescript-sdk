import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1HeaderRequest = {
  /** Name of Header */
  title?: string;
  /** Content of HTML version */
  html?: string;
  /** Content of plain text version */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1HeaderRequestSchema: Schema<Api1HeaderRequest> = s.object<Api1HeaderRequest>(
  {
    title: s.optional(s.string()),
    html: s.optional(s.string()),
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
