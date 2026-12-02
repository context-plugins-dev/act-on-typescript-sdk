import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Source2 = {
  id?: string;
  name?: string;
  type?: string;
  parentId?: string;
  filter?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const source2Schema: Schema<Source2> = s.object<Source2>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    parentId: s.optional(s.string()),
    filter: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
