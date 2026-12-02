import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ListOptinRequest = {
  /** A CSV file to upload with one column containing emails only. */
  file?: Uint8Array;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListOptinRequestSchema: Schema<Api1ListOptinRequest> = s.object<Api1ListOptinRequest>(
  {
    file: s.optional(s.bytes()),
  },
  { additionalProperties: s.json() },
);
