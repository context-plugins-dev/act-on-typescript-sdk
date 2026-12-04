import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1FooterRequestAddANewFooter = {
  /** Name of footer */
  title?: string;
  /** Content of HTML version */
  html?: string;
  /** Content of plain text version */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1FooterRequestAddANewFooterSchema: Schema<Api1FooterRequestAddANewFooter> =
  s.object<Api1FooterRequestAddANewFooter>(
    {
      title: s.optional(s.string()),
      html: s.optional(s.string()),
      text: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
