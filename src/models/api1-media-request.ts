import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MediaRequest = {
  file?: Uint8Array;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MediaRequestSchema: Schema<Api1MediaRequest> = s.object<Api1MediaRequest>(
  {
    file: s.optional(s.bytes()),
    _keysMap: {
      file: "File",
    },
  },
  { additionalProperties: s.json() },
);
