import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MediaReportTimeline400Error1 = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MediaReportTimeline400Error1Schema: Schema<Api1MediaReportTimeline400Error1> =
  s.object<Api1MediaReportTimeline400Error1>(
    {
      errorCode: s.defaulted(s.int(), 0),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
