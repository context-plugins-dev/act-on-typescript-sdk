import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Mapping1 = {
  csvColumn?: string;
  actonColumn?: string;
  /** @default true */
  overwriteExistingValue?: boolean;
  dataFormat?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mapping1Schema: Schema<Mapping1> = s.object<Mapping1>(
  {
    csvColumn: s.optional(s.string()),
    actonColumn: s.optional(s.string()),
    overwriteExistingValue: s.defaulted(s.boolean(), true),
    dataFormat: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
