import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2UclV2ImportContactsResponse = {
  status?: string;
  keyPoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2UclV2ImportContactsResponseSchema: Schema<UclV2UclV2ImportContactsResponse> =
  s.object<UclV2UclV2ImportContactsResponse>(
    {
      status: s.optional(s.string()),
      keyPoint: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
