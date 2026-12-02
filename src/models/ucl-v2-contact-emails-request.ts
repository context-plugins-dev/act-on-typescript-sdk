import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2ContactEmailsRequest = {
  string?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2ContactEmailsRequestSchema: Schema<UclV2ContactEmailsRequest> =
  s.object<UclV2ContactEmailsRequest>(
    {
      string: s.optional(s.array(s.string())),
      _keysMap: {
        string: "STRING",
      },
    },
    { additionalProperties: s.json() },
  );
