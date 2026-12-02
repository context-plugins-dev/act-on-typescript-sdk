import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entryModelSchema, type EntryModel } from "./entry-model.js";

export type Api1FormResponse = {
  entries?: EntryModel[];
  folder?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1FormResponseSchema: Schema<Api1FormResponse> = s.object<Api1FormResponse>(
  {
    entries: s.optional(s.array(s.lazy(() => entryModelSchema))),
    folder: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
