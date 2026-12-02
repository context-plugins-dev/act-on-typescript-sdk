import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entryActOnApi1PageApiSchema, type EntryActOnApi1PageApi } from "./entry-act-on-api1-page-api.js";

export type Api1PageResponse = {
  entries?: EntryActOnApi1PageApi[];
  folder?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1PageResponseSchema: Schema<Api1PageResponse> = s.object<Api1PageResponse>(
  {
    entries: s.optional(s.array(s.lazy(() => entryActOnApi1PageApiSchema))),
    folder: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
