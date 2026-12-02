import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { incomingTrafficSchema, type IncomingTraffic } from "./incoming-traffic.js";

export type Api1PageReportResponse = {
  /** @default 0 */
  uniqueUnknownVisits?: number;
  /** @default 0 */
  totalVisits?: number;
  incomingTraffic?: IncomingTraffic;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1PageReportResponseSchema: Schema<Api1PageReportResponse> = s.object<Api1PageReportResponse>(
  {
    uniqueUnknownVisits: s.defaulted(s.int(), 0),
    totalVisits: s.defaulted(s.int(), 0),
    incomingTraffic: s.optional(s.lazy(() => incomingTrafficSchema)),
    _keysMap: {
      uniqueUnknownVisits: "unique_unknown_visits",
      totalVisits: "total_visits",
      incomingTraffic: "incoming_traffic",
    },
  },
  { additionalProperties: s.json() },
);
