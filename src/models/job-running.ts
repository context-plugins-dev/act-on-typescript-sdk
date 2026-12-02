import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobRunning = {
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobRunningSchema: Schema<JobRunning> = s.object<JobRunning>(
  {
    status: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
