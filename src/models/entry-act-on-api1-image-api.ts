import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EntryActOnApi1ImageApi = {
  creationTime?: string;
  /** @default 0 */
  size?: number;
  thumb?: string;
  name?: string;
  width?: string;
  id?: string;
  lastModified?: string;
  url?: string;
  height?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entryActOnApi1ImageApiSchema: Schema<EntryActOnApi1ImageApi> = s.object<EntryActOnApi1ImageApi>(
  {
    creationTime: s.optional(s.string()),
    size: s.defaulted(s.int(), 0),
    thumb: s.optional(s.string()),
    name: s.optional(s.string()),
    width: s.optional(s.string()),
    id: s.optional(s.string()),
    lastModified: s.optional(s.string()),
    url: s.optional(s.string()),
    height: s.optional(s.string()),
    _keysMap: {
      creationTime: "creation_time",
      lastModified: "last_modified",
    },
  },
  { additionalProperties: s.json() },
);
