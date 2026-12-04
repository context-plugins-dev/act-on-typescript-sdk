import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MediaReportViews400ErrorGetAMediaViewReport = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MediaReportViews400ErrorGetAMediaViewReportSchema: Schema<Api1MediaReportViews400ErrorGetAMediaViewReport> =
  s.object<Api1MediaReportViews400ErrorGetAMediaViewReport>(
    {
      errorCode: s.defaulted(s.int(), 0),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
