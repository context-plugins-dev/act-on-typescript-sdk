import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MediaReportViewsResponse = {
  /** @default true */
  known?: boolean;
  recipient?: string;
  campaign?: string;
  action?: string;
  /** @default 0 */
  totalCount?: number;
  srcid?: string;
  cid?: string;
  tstamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MediaReportViewsResponseSchema: Schema<Api1MediaReportViewsResponse> =
  s.object<Api1MediaReportViewsResponse>(
    {
      known: s.defaulted(s.boolean(), true),
      recipient: s.optional(s.string()),
      campaign: s.optional(s.string()),
      action: s.optional(s.string()),
      totalCount: s.defaulted(s.int(), 0),
      srcid: s.optional(s.string()),
      cid: s.optional(s.string()),
      tstamp: s.optional(s.string()),
      _keysMap: {
        totalCount: "total_count",
      },
    },
    { additionalProperties: s.json() },
  );
