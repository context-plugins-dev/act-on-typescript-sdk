import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** See "What's Next" for information on segmentation types. */
export const TypeUclV2SegmentRequest = {
  DirectSelect: "DIRECT_SELECT",
  Query: "QUERY",
  Search: "SEARCH",
} as const;
export type TypeUclV2SegmentRequest =
  | (typeof TypeUclV2SegmentRequest)[keyof typeof TypeUclV2SegmentRequest]
  | (string & {});

export const typeUclV2SegmentRequestSchema: EnumSchema<TypeUclV2SegmentRequest> =
  s.enumOf<TypeUclV2SegmentRequest>(TypeUclV2SegmentRequest);
