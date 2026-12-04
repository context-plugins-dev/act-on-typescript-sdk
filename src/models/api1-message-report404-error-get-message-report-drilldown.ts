import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MessageReport404ErrorGetMessageReportDrilldown = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MessageReport404ErrorGetMessageReportDrilldownSchema: Schema<Api1MessageReport404ErrorGetMessageReportDrilldown> =
  s.object<Api1MessageReport404ErrorGetMessageReportDrilldown>(
    {
      errorCode: s.defaulted(s.int(), 0),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
