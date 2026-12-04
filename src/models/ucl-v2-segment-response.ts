import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceUclV2SegmentResponseSchema,
  type SourceUclV2SegmentResponse,
} from "./source-ucl-v2-segment-response.js";

export type UclV2SegmentResponse = {
  source?: SourceUclV2SegmentResponse;
  errorMessage?: unknown;
  /** @default 0 */
  statusCode?: number;
  objectId?: unknown;
  /** @default true */
  isSuccess?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2SegmentResponseSchema: Schema<UclV2SegmentResponse> = s.object<UclV2SegmentResponse>(
  {
    source: s.optional(s.lazy(() => sourceUclV2SegmentResponseSchema)),
    errorMessage: s.optional(s.unknown()),
    statusCode: s.defaulted(s.int(), 0),
    objectId: s.optional(s.unknown()),
    isSuccess: s.defaulted(s.boolean(), true),
  },
  { additionalProperties: s.json() },
);
