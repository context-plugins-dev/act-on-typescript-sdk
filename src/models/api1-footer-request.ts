import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1FooterRequest = {
  /** Name of Footer */
  title?: string;
  /** Specify valid HTML for the footer. */
  html?: string;
  /** Specify the text version of the footer. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1FooterRequestSchema: Schema<Api1FooterRequest> = s.object<Api1FooterRequest>(
  {
    title: s.optional(s.string()),
    html: s.optional(s.string()),
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
