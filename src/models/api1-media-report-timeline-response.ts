import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MediaReportTimelineResponse = {
  date?: string;
  /** @default 0 */
  unique?: number;
  /** @default 0 */
  total?: number;
  /** @default 0 */
  known?: number;
  /** @default 0 */
  unknown?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MediaReportTimelineResponseSchema: Schema<Api1MediaReportTimelineResponse> =
  s.object<Api1MediaReportTimelineResponse>(
    {
      date: s.optional(s.string()),
      unique: s.defaulted(s.int(), 0),
      total: s.defaulted(s.int(), 0),
      known: s.defaulted(s.int(), 0),
      unknown: s.defaulted(s.int(), 0),
    },
    { additionalProperties: s.json() },
  );
