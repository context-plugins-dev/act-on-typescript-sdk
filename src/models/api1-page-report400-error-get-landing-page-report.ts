import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1PageReport400ErrorGetLandingPageReport = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1PageReport400ErrorGetLandingPageReportSchema: Schema<Api1PageReport400ErrorGetLandingPageReport> =
  s.object<Api1PageReport400ErrorGetLandingPageReport>(
    {
      errorCode: s.defaulted(s.int(), 0),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
