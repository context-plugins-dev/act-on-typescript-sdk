import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated = {
  filter?: Record<string, unknown>;
  id?: string;
  name?: string;
  parentId?: string;
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedSchema: Schema<UclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated> =
  s.object<UclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated>(
    {
      filter: s.optional(s.record(s.string(), s.unknown())),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      parentId: s.optional(s.string()),
      type: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
