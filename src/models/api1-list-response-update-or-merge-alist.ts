import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ListResponseUpdateOrMergeAList = {
  status?: string;
  message?: string;
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListResponseUpdateOrMergeAListSchema: Schema<Api1ListResponseUpdateOrMergeAList> =
  s.object<Api1ListResponseUpdateOrMergeAList>(
    {
      status: s.optional(s.string()),
      message: s.optional(s.string()),
      jobId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
