import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MediaReportResponse = {
  /** @default 0 */
  totalKnownViews?: number;
  /** @default 0 */
  totalUnknownViews?: number;
  /** @default 0 */
  uniqueKnownViews?: number;
  /** @default 0 */
  uniqueUnknownViews?: number;
  /** @default 0 */
  totalMessages?: number;
  /** @default 0 */
  totalFromMessages?: number;
  /** @default 0 */
  uniqueFromMessages?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MediaReportResponseSchema: Schema<Api1MediaReportResponse> =
  s.object<Api1MediaReportResponse>(
    {
      totalKnownViews: s.defaulted(s.int(), 0),
      totalUnknownViews: s.defaulted(s.int(), 0),
      uniqueKnownViews: s.defaulted(s.int(), 0),
      uniqueUnknownViews: s.defaulted(s.int(), 0),
      totalMessages: s.defaulted(s.int(), 0),
      totalFromMessages: s.defaulted(s.int(), 0),
      uniqueFromMessages: s.defaulted(s.int(), 0),
      _keysMap: {
        totalKnownViews: "total_known_views",
        totalUnknownViews: "total_unknown_views",
        uniqueKnownViews: "unique_known_views",
        uniqueUnknownViews: "unique_unknown_views",
        totalMessages: "total_messages",
        totalFromMessages: "total_from_messages",
        uniqueFromMessages: "unique_from_messages",
      },
    },
    { additionalProperties: s.json() },
  );
