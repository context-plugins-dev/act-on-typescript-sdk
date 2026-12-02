import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EntryActOnApi1MediaApi = {
  /** @default 0 */
  creationTime?: number;
  size?: string;
  name?: string;
  id?: string;
  lastModified?: string;
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entryActOnApi1MediaApiSchema: Schema<EntryActOnApi1MediaApi> = s.object<EntryActOnApi1MediaApi>(
  {
    creationTime: s.defaulted(s.int(), 0),
    size: s.optional(s.string()),
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    lastModified: s.optional(s.string()),
    url: s.optional(s.string()),
    _keysMap: {
      creationTime: "creation_time",
      lastModified: "last_modified",
    },
  },
  { additionalProperties: s.json() },
);
