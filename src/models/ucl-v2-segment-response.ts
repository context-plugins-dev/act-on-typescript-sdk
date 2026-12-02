import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { source2Schema, type Source2 } from "./source2.js";

export type UclV2SegmentResponse = {
  source?: Source2;
  errorMessage?: Record<string, unknown>;
  /** @default 0 */
  statusCode?: number;
  objectId?: Record<string, unknown>;
  /** @default true */
  isSuccess?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2SegmentResponseSchema: Schema<UclV2SegmentResponse> = s.object<UclV2SegmentResponse>(
  {
    source: s.optional(s.lazy(() => source2Schema)),
    errorMessage: s.optional(s.record(s.string(), s.unknown())),
    statusCode: s.defaulted(s.int(), 0),
    objectId: s.optional(s.record(s.string(), s.unknown())),
    isSuccess: s.defaulted(s.boolean(), true),
  },
  { additionalProperties: s.json() },
);
