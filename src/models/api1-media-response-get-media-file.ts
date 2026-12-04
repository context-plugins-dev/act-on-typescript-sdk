import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MediaResponseGetMediaFile = {
  id?: string;
  name?: string;
  url?: string;
  targetUrl?: string;
  /** @default 0 */
  creationTime?: number;
  /** @default 0 */
  lastModified?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MediaResponseGetMediaFileSchema: Schema<Api1MediaResponseGetMediaFile> =
  s.object<Api1MediaResponseGetMediaFile>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      url: s.optional(s.string()),
      targetUrl: s.optional(s.string()),
      creationTime: s.defaulted(s.int(), 0),
      lastModified: s.defaulted(s.int(), 0),
      _keysMap: {
        targetUrl: "target_url",
        creationTime: "creation_time",
        lastModified: "last_modified",
      },
    },
    { additionalProperties: s.json() },
  );
