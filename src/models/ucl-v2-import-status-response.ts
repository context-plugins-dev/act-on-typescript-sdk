import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSchema, type Data } from "./data.js";

export type UclV2ImportStatusResponse = {
  data?: Data;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2ImportStatusResponseSchema: Schema<UclV2ImportStatusResponse> =
  s.object<UclV2ImportStatusResponse>(
    {
      data: s.optional(s.lazy(() => dataSchema)),
    },
    { additionalProperties: s.json() },
  );
