import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2SegmentContactsRequest1 = {
  addString?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2SegmentContactsRequest1Schema: Schema<UclV2SegmentContactsRequest1> =
  s.object<UclV2SegmentContactsRequest1>(
    {
      addString: s.optional(s.array(s.string())),
      _keysMap: {
        addString: "ADD STRING",
      },
    },
    { additionalProperties: s.json() },
  );
