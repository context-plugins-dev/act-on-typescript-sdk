import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2SegmentContactsRequest = {
  /** Array of UCL contact IDs */
  rawBody?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2SegmentContactsRequestSchema: Schema<UclV2SegmentContactsRequest> =
  s.object<UclV2SegmentContactsRequest>(
    {
      rawBody: s.optional(s.array(s.string())),
      _keysMap: {
        rawBody: "RAW_BODY",
      },
    },
    { additionalProperties: s.json() },
  );
