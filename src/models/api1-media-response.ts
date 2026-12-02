import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entryActOnApi1MediaApiSchema, type EntryActOnApi1MediaApi } from "./entry-act-on-api1-media-api.js";

export type Api1MediaResponse = {
  entries?: EntryActOnApi1MediaApi[];
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MediaResponseSchema: Schema<Api1MediaResponse> = s.object<Api1MediaResponse>(
  {
    entries: s.optional(s.array(s.lazy(() => entryActOnApi1MediaApiSchema))),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
