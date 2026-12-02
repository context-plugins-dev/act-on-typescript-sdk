import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ListResponse1 = {
  status?: string;
  message?: string;
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListResponse1Schema: Schema<Api1ListResponse1> = s.object<Api1ListResponse1>(
  {
    status: s.optional(s.string()),
    message: s.optional(s.string()),
    jobId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
