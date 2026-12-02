import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1HeaderRequest1 = {
  /** Header Name */
  title?: string;
  /** Contents of HTML version of header */
  html?: string;
  /** Contents of plain text version of header */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1HeaderRequest1Schema: Schema<Api1HeaderRequest1> = s.object<Api1HeaderRequest1>(
  {
    title: s.optional(s.string()),
    html: s.optional(s.string()),
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
