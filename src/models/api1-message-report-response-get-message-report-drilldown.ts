import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MessageReportResponseGetMessageReportDrilldown = {
  /** @default 0 */
  offset?: number;
  /** @default 0 */
  count?: number;
  /** @default 0 */
  totalCount?: number;
  result?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MessageReportResponseGetMessageReportDrilldownSchema: Schema<Api1MessageReportResponseGetMessageReportDrilldown> =
  s.object<Api1MessageReportResponseGetMessageReportDrilldown>(
    {
      offset: s.defaulted(s.int(), 0),
      count: s.defaulted(s.int(), 0),
      totalCount: s.defaulted(s.int(), 0),
      result: s.optional(s.array(s.unknown())),
    },
    { additionalProperties: s.json() },
  );
