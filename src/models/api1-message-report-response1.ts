import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MessageReportResponse1 = {
  /** @default 0 */
  offset?: number;
  /** @default 0 */
  count?: number;
  /** @default 0 */
  totalCount?: number;
  result?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MessageReportResponse1Schema: Schema<Api1MessageReportResponse1> =
  s.object<Api1MessageReportResponse1>(
    {
      offset: s.defaulted(s.int(), 0),
      count: s.defaulted(s.int(), 0),
      totalCount: s.defaulted(s.int(), 0),
      result: s.optional(s.array(s.record(s.string(), s.unknown()))),
    },
    { additionalProperties: s.json() },
  );
