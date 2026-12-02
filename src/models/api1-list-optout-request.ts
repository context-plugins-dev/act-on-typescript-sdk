import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ListOptoutRequest = {
  /** A CSV format file to upload with one column containing emails only. */
  file?: Uint8Array;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListOptoutRequestSchema: Schema<Api1ListOptoutRequest> = s.object<Api1ListOptoutRequest>(
  {
    file: s.optional(s.bytes()),
  },
  { additionalProperties: s.json() },
);
