import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1LogoRequest = {
  /** Specify a name for the image */
  name?: string;
  /** Specify the alternative text for the image */
  alttext?: string;
  /** Specify the text to display when hovering over the image */
  tooltip?: string;
  /** Specify the target URL for the image. */
  targeturl?: string;
  /** Attach the image file */
  file?: Uint8Array;
  /** Specify the link to the image file. */
  imagelink?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1LogoRequestSchema: Schema<Api1LogoRequest> = s.object<Api1LogoRequest>(
  {
    name: s.optional(s.string()),
    alttext: s.optional(s.string()),
    tooltip: s.optional(s.string()),
    targeturl: s.optional(s.string()),
    file: s.optional(s.bytes()),
    imagelink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
