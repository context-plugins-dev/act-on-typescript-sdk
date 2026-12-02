import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailsSchema, type Details } from "./details.js";

export type SuccessfulResponse = {
  status?: string;
  jobDetails?: string;
  details?: Details;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successfulResponseSchema: Schema<SuccessfulResponse> = s.object<SuccessfulResponse>(
  {
    status: s.optional(s.string()),
    jobDetails: s.optional(s.string()),
    details: s.optional(s.lazy(() => detailsSchema)),
  },
  { additionalProperties: s.json() },
);
