import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ImageRequest = {
  /** Specify a name for the image */
  name?: string;
  file?: Uint8Array;
  /** Specify the foler name you would like the image to be added to */
  foldername?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ImageRequestSchema: Schema<Api1ImageRequest> = s.object<Api1ImageRequest>(
  {
    name: s.optional(s.string()),
    file: s.optional(s.bytes()),
    foldername: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
