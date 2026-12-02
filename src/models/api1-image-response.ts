import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entryActOnApi1ImageApiSchema, type EntryActOnApi1ImageApi } from "./entry-act-on-api1-image-api.js";

export type Api1ImageResponse = {
  entries?: EntryActOnApi1ImageApi[];
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ImageResponseSchema: Schema<Api1ImageResponse> = s.object<Api1ImageResponse>(
  {
    entries: s.optional(s.array(s.lazy(() => entryActOnApi1ImageApiSchema))),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
