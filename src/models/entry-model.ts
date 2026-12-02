import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EntryModel = {
  /** @default 0 */
  creationTime?: number;
  description?: string;
  /** @default 0 */
  modified?: number;
  id?: string;
  title?: string;
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entryModelSchema: Schema<EntryModel> = s.object<EntryModel>(
  {
    creationTime: s.defaulted(s.int(), 0),
    description: s.optional(s.string()),
    modified: s.defaulted(s.int(), 0),
    id: s.optional(s.string()),
    title: s.optional(s.string()),
    url: s.optional(s.string()),
    _keysMap: {
      creationTime: "creation_time",
    },
  },
  { additionalProperties: s.json() },
);
