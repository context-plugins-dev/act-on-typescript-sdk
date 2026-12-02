import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EntryActOnApi1PageApi = {
  creationTime?: string;
  modified?: string;
  id?: string;
  title?: string;
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entryActOnApi1PageApiSchema: Schema<EntryActOnApi1PageApi> = s.object<EntryActOnApi1PageApi>(
  {
    creationTime: s.optional(s.string()),
    modified: s.optional(s.string()),
    id: s.optional(s.string()),
    title: s.optional(s.string()),
    url: s.optional(s.string()),
    _keysMap: {
      creationTime: "creation_time",
    },
  },
  { additionalProperties: s.json() },
);
