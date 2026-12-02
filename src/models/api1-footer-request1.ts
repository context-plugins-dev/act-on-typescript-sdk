import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1FooterRequest1 = {
  /** Name of footer */
  title?: string;
  /** Content of HTML version */
  html?: string;
  /** Content of plain text version */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1FooterRequest1Schema: Schema<Api1FooterRequest1> = s.object<Api1FooterRequest1>(
  {
    title: s.optional(s.string()),
    html: s.optional(s.string()),
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
