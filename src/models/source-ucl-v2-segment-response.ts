import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceUclV2SegmentResponse = {
  id?: string;
  name?: string;
  type?: string;
  parentId?: string;
  filter?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceUclV2SegmentResponseSchema: Schema<SourceUclV2SegmentResponse> =
  s.object<SourceUclV2SegmentResponse>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      type: s.optional(s.string()),
      parentId: s.optional(s.string()),
      filter: s.optional(s.unknown()),
    },
    { additionalProperties: s.json() },
  );
