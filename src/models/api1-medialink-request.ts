import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MedialinkRequest = {
  /** Specify the source URL */
  url?: string;
  /** Specify the folder name you would like the media file added to */
  foldername?: string;
  /** Specify a name for the media link */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MedialinkRequestSchema: Schema<Api1MedialinkRequest> = s.object<Api1MedialinkRequest>(
  {
    url: s.optional(s.string()),
    foldername: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
