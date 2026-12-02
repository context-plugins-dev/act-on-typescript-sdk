import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultSchema, type Result } from "./result.js";

export type Api1FormReportResponse = {
  /** @default 0 */
  count?: number;
  result?: Result[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1FormReportResponseSchema: Schema<Api1FormReportResponse> = s.object<Api1FormReportResponse>(
  {
    count: s.defaulted(s.int(), 0),
    result: s.optional(s.array(s.lazy(() => resultSchema))),
  },
  { additionalProperties: s.json() },
);
