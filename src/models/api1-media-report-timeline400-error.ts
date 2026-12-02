import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MediaReportTimeline400Error = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MediaReportTimeline400ErrorSchema: Schema<Api1MediaReportTimeline400Error> =
  s.object<Api1MediaReportTimeline400Error>(
    {
      errorCode: s.defaulted(s.int(), 0),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
