import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2ImportContactsRequest = {
  /** CSV with contact data matching the provided import definition. Limit of 200MB. */
  file?: Uint8Array;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2ImportContactsRequestSchema: Schema<UclV2ImportContactsRequest> =
  s.object<UclV2ImportContactsRequest>(
    {
      file: s.optional(s.bytes()),
    },
    { additionalProperties: s.json() },
  );
