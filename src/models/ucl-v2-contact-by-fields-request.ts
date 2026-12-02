import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2ContactByFieldsRequest = {
  /**
   * The body should be an array of strings listing the names of the fields to be returned: ["e-mail
   * address","first name"]
   */
  body?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2ContactByFieldsRequestSchema: Schema<UclV2ContactByFieldsRequest> =
  s.object<UclV2ContactByFieldsRequest>(
    {
      body: s.optional(s.string()),
      _keysMap: {
        body: "Body",
      },
    },
    { additionalProperties: s.json() },
  );
