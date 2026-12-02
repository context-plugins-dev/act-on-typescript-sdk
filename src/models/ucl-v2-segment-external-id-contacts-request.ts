import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2SegmentExternalIdContactsRequest = {
  object?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2SegmentExternalIdContactsRequestSchema: Schema<UclV2SegmentExternalIdContactsRequest> =
  s.object<UclV2SegmentExternalIdContactsRequest>(
    {
      object: s.optional(s.array(s.record(s.string(), s.unknown()))),
      _keysMap: {
        object: "OBJECT",
      },
    },
    { additionalProperties: s.json() },
  );
