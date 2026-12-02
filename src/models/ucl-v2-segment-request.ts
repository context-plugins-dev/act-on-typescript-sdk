import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { type2Schema, type Type2 } from "./type2.js";

export type UclV2SegmentRequest = {
  name: string;
  /** For top-level segments, set this to "l-unified-contacts" */
  parentId: string;
  /** See "What's Next" for information on segmentation types. */
  type: Type2;
  filter?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2SegmentRequestSchema: Schema<UclV2SegmentRequest> = s.object<UclV2SegmentRequest>(
  {
    name: s.string(),
    parentId: s.string(),
    type: type2Schema,
    filter: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
