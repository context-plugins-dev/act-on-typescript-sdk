import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2ContactIdsRequest = {
  addString?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2ContactIdsRequestSchema: Schema<UclV2ContactIdsRequest> = s.object<UclV2ContactIdsRequest>(
  {
    addString: s.optional(s.array(s.string())),
    _keysMap: {
      addString: "ADD STRING",
    },
  },
  { additionalProperties: s.json() },
);
