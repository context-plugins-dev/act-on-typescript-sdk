import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EteV1Email500ErrorEteRequest = {
  errorName?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eteV1Email500ErrorEteRequestSchema: Schema<EteV1Email500ErrorEteRequest> =
  s.object<EteV1Email500ErrorEteRequest>(
    {
      errorName: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
